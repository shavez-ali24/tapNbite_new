import csv
import json
import tempfile
import unittest
from unittest.mock import patch
from types import SimpleNamespace
import ai_benchmark as ai


class VisibilityTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        folder = ai.Path(tmp.name)
        mock = patch.object(ai, 'PRIVATE', folder)
        mock.start()
        self.addCleanup(mock.stop)
        self.bank = ai.questions()

    def test_offline(self):
        with patch.object(ai.urllib.request, 'build_opener') as opener:
            with self.assertRaises(ValueError):
                ai.run_api(SimpleNamespace(approve_api_cost=False), self.bank)
            opener.assert_not_called()

    def test_parsers(self):
        url = 'https://example.org/page'
        text = dict(type='text', text='fixture', annotations=[dict(type='url_citation', url=url)])
        for provider, payload in {
            'openai': dict(output=[dict(type='message', content=[dict(text,type='output_text')])]),
            'xai': dict(output=[dict(type='message', content=[text])]),
            'gemini': dict(steps=[dict(type='model_output', content=[text])]),
            'anthropic': dict(content=[dict(type='text', text='fixture', citations=[
                dict(type='web_search_result_location', url=url)])]),
            'perplexity': dict(output=[dict(type='search_results', results=[dict(url=url)]),
                dict(type='message',content=[dict(type='output_text', text='fixture [1]')])])
        }.items():
            req = ai.request_spec(provider, 'auto', 'fixture', 'dummy')
            self.assertEqual(req.full_url, ai.PROVIDERS[provider][0])
            self.assertEqual(ai.extract(payload)[1], [url])
        with self.assertRaises(ValueError):
            ai.extract(dict(status='incomplete'))

    def test_import_and_comparison(self):
        sample = ai.csv_rows(ai.DOCS/'AI_MANUAL_TEST.csv')[0]
        sample.update(timestamp='2025-01-10T12:00:00Z', surface='Bing', model='undisclosed',
                      search_available='yes', search_used='unknown', reviewed='yes',
                      mentions=ai.BRAND+'|Petpooja', cited_urls='https://tapnbite.com/help?q=private')
        path = ai.PRIVATE/'fixture.csv'
        with path.open('w') as out:
            w = csv.DictWriter(out, fieldnames=list(sample))
            w.writeheader()
            w.writerow(sample)
        for _ in range(2):
            ai.import_manual(path,self.bank)
        row, = ai.observations()
        self.assertEqual(row['cited_urls'], ['https://tapnbite.com/help'])
        prior = dict(row, timestamp='2025-01-03T12:00:00Z', position=2)
        api = dict(row, channel='api', surface='openai', cited_urls=[], mentions=[])
        groups = ai.summarize([row,prior,api],'weekly',ai.dt.date(2025,1,10))
        self.assertEqual(len(groups),2)
        self.assertEqual(groups[0]['uncited_prompts'][0]['id'],row['id'])
        self.assertIsNone(groups[0]['current']['share_of_voice'])
        self.assertEqual(groups[1]['matched_previous']['mean_explicit_position'],2)
        self.assertIsNone(groups[1]['current']['mean_explicit_position'])
        self.assertEqual(groups[1]['current']['share_of_voice'],0.5)
        ai.save(dict(row,timestamp=ai.dt.datetime.now(ai.UTC).isoformat()))
        ai.report('monthly')
        self.assertTrue(ai.csv_rows(next((ai.PRIVATE/'reports').glob('*.csv'))))

    def test_boundaries(self):
        self.assertFalse(ai.cited('https://tapnbite.com.example.org/'))
        self.assertEqual(ai.mentions('https://tapnbite.com/'),[])
        self.assertEqual(ai.mentions('TapnBite Tap N Bite'),[ai.BRAND])
        with self.assertRaises(ValueError):
            ai.clean_url('https://tapnbite.com@invalid.test')
