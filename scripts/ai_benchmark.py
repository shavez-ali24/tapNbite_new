"""Offline by default. API calls require explicit per-run authorisation and a model."""
import argparse
import csv
import datetime as dt
import json
import os
import re
import urllib.request
import uuid
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

DOCS = Path('docs/seo')
PRIVATE = Path('.seo/private/ai')
PROVIDERS = {
    'openai': ('https://api.openai.com/v1/responses', 'OPENAI_API_KEY'),
    'gemini': ('https://generativelanguage.googleapis.com/v1beta/interactions', 'GEMINI_API_KEY'),
    'anthropic': ('https://api.anthropic.com/v1/messages', 'ANTHROPIC_API_KEY'),
    'perplexity': ('https://api.perplexity.ai/v1/agent', 'PERPLEXITY_API_KEY'),
    'xai': ('https://api.x.ai/v1/responses', 'XAI_API_KEY'),
}
SURFACES = ['ChatGPT Search','Gemini','Google AI Overviews','Google AI Mode','Microsoft Copilot','Bing','Perplexity','Claude','Grok']
BRAND = 'Tap N Bite'
ALIASES = {BRAND: r'tap[ -]?n[ -]?bite|टैप एन बाइट', 'Petpooja':r'pet[ -]?pooja|पेटपूजा',
           'Restroworks':r'restroworks|posist|रेस्ट्रोवर्क्स','SlickPOS':'slickpos','DotPe':'dotpe',
           'Gofrugal':'gofrugal','UrbanPiper':'urbanpiper','Vyapar':'vyapar','LimeTray':'limetray',
           'Marg ERP':'marg erp','Torqus':'torqus','eZee Optimus':'ezee optimus','Toast POS':'toast pos',
           'Square for Restaurants':'square for restaurants','Lightspeed Restaurant':'lightspeed restaurant',
           'TouchBistro':'touchbistro','Foodics':'foodics','Thrive':'thrive now|thrivenow'}
UTC=dt.timezone.utc

def require(condition, message):
    if not condition:
        raise ValueError(message)

def csv_rows(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))

def questions():
    rows=csv_rows(DOCS/'AI_PROMPT_BENCHMARK.csv')
    require(len(rows)==len({r['id'] for r in rows})==100,'Expected 100 distinct prompt IDs')
    return {r['id']:r for r in rows}

def mentions(text):
    # Exclude URL-only mentions and email addresses. Count a vendor once per answer.
    plain=re.sub(r'https?://\S+|\S+@\S+|\b\S+\.com\b',' ',text,flags=re.I)
    return [name for name,pattern in ALIASES.items() if re.search(r'(?<!\w)(?:'+pattern+r')(?!\w)',plain,re.I)]

def clean_url(raw):
    link=urlsplit(raw.strip())
    require(link.scheme in ['http','https'] and link.hostname and not link.username and not link.password,'Invalid citation')
    return urlunsplit((link.scheme,link.netloc,link.path,'',''))

def cited(url):
    host=urlsplit(url).hostname
    return host=='tapnbite.com' or host.endswith('.tapnbite.com')

def request_spec(provider,model,query,key):
    endpoint=PROVIDERS[provider][0]
    headers={'Content-Type':'application/json','Authorization':'Bearer '+key}
    body={'model':model,'input':query,'tools':[{'type':'web_search'}]}
    if provider=='openai':
        body['store']=False
    if provider=='gemini':
        headers={'Content-Type':'application/json','x-goog-api-key':key,'Api-Revision':'2026-05-20'}
        body['tools']=[{'type':'google_search'}]
    if provider=='anthropic':
        headers={'Content-Type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01'}
        body={'model':model,'max_tokens':1200,'messages':[{'role':'user','content':query}],
              'tools':[{'type':'web_search_20250305','name':'web_search','max_uses':2}]}
    if provider=='perplexity':
        require(model=='auto','Use auto for Perplexity Agent and record the returned model when available')
        body={'effort':'fast','input':query}
    return urllib.request.Request(endpoint,data=json.dumps(body).encode(),headers=headers,method='POST')

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        return None

def extract(payload):
    require(not payload.get('error') and payload.get('status') in (None,'completed','succeeded') and payload.get('stop_reason') not in ('max_tokens','refusal','pause_turn'),'No complete API answer')
    text=[]; urls=[]; results=[]; searched=False
    items=payload.get('output') or payload.get('steps') or payload.get('outputs') or payload.get('content') or []
    for item in items:
        kind=item.get('type')
        if kind in ('web_search_call','google_search_call','google_search_result','web_search_tool_result','search_results') or item.get('name')=='web_search':
            searched=True
        if kind=='search_results':
            results.extend(item.get('results') or item.get('search_results') or [])
        parts=item.get('content',[]) if kind in ('message','model_output') else [item]
        for part in parts:
            if part.get('type') not in ('text','output_text'):continue
            text.append(part.get('text',''))
            for a in (part.get('annotations') or [])+(part.get('citations') or []):
                if a.get('url') and a.get('type') in ('url_citation','web_search_result_location'):
                    urls.append(a['url'])
    answer='\n'.join(text).strip()
    require(answer,'No answer text. Review provider response format.')
    for marker in re.findall(r'\[(\d+)\]',answer):
        n=int(marker)
        if 1<=n<=len(results) and results[n-1].get('url'):urls.append(results[n-1]['url'])
    return answer,sorted({clean_url(u) for u in urls}), 'yes' if searched else 'unknown'

def record(prompt,channel,surface,model,timestamp,available,used,names,urls,position=None):
    when=dt.datetime.fromisoformat(timestamp.replace('Z','+00:00'))
    require(when.tzinfo and when<=dt.datetime.now(UTC),'Expected a past timestamp with timezone')
    require(model.strip() and surface in (SURFACES if channel=='consumer' else PROVIDERS),'Unknown surface or missing model')
    require(available in ('yes','no','unknown') and used in ('yes','no','unknown'),'Invalid search status')
    require(not (available=='no' and used=='yes'),'Inconsistent search status')
    require(all(name in ALIASES for name in names),'Use tracking sheet brand names')
    require(position is None or (isinstance(position,int) and position>0 and BRAND in names),'Invalid explicit position')
    return {**prompt,'channel':channel,'surface':surface,'model':model,'timestamp':when.astimezone(UTC).isoformat(),
            'search_available':available,'search_used':used,'mentions':sorted(set(names)),
            'cited_urls':sorted({clean_url(u) for u in urls}),'position':position}

def save(row,folder=None):
    folder=folder or PRIVATE
    dest=folder/'observations'
    dest.mkdir(parents=True,exist_ok=True,mode=0o700)
    name=dest/(uuid.uuid4().hex+'.json')
    with name.open('x') as f:json.dump(row,f,ensure_ascii=False,indent=2)
    return name

def run_api(args,bank):
    require(args.approve_api_cost and args.provider and args.model and args.ids,'Explicit provider, model, IDs and cost approval required')
    selected=args.ids.split(',')
    require(all(i in bank for i in selected) and len(set(selected))==len(selected),'Unknown or duplicate ID')
    require(1<=args.repeat and len(selected)*args.repeat<=100,'Maximum 100 requests per approved run')
    provider=args.provider
    key=os.environ.get(PROVIDERS[provider][1])
    require(key,'Missing server-side API credential')
    opener=urllib.request.build_opener(NoRedirect())
    for _ in range(args.repeat):
        for ident in selected:
            q=bank[ident]
            sent=q['query']+(' (भारत)' if q['language']=='hi' else ' (India)')
            req=request_spec(provider,args.model,sent,key)
            try:
                with opener.open(req,timeout=90) as response:payload=json.load(response)
            except Exception:
                raise ValueError('Provider request failed for '+ident+'. No automatic retry.') from None
            answer,urls,used=extract(payload)
            actual=payload.get('model') or ('undisclosed' if args.model=='auto' else args.model)
            row=record(q,'api',provider,actual,dt.datetime.now(UTC).isoformat(),'yes',used,mentions(answer),urls)
            row.update(sent_query=sent,requested_model=args.model,review_text=answer)
            print('Saved private API observation',ident,save(row).stem)

def import_manual(file,bank):
    prior=observations()
    def key(r):return r['surface'],r['timestamp'],r['id'],r['model']
    seen={key(r) for r in prior if r['channel']=='consumer'}
    batch=[]
    for raw in csv_rows(file):
        if not raw['timestamp']:continue
        q=bank[raw['id']]
        require(raw['query']==q['query'] and raw['language']==q['language'] and raw['location']==q['location'],'Query context mismatch')
        split=lambda k:[v.strip() for v in raw[k].split('|') if v.strip()]
        row=record(q,'consumer',raw['surface'],raw['model'],raw['timestamp'],raw['search_available'],raw['search_used'],split('mentions'),split('cited_urls'),int(raw['position']) if raw['position'] else None)
        require(raw['reviewed']=='yes','Review empty mentions and citations before importing')
        if key(row) not in seen:batch.append(row);seen.add(key(row))
    for row in batch:save(row)
    print('Added',len(batch),'manual observations')

def observations(folder=None):
    folder=folder or PRIVATE
    rows=[]
    for file in sorted((folder/'observations').glob('*.json')):
        row=json.loads(file.read_text())
        review=folder/'reviews'/(file.stem+'.json')
        if review.exists():
            override=json.loads(review.read_text())
            require(set(override)<=set(['position','mentions','cited_urls','search_used']),'Invalid review field')
            row.update(override)
        rows.append(record(row,row['channel'],row['surface'],row['model'],row['timestamp'],row['search_available'],row['search_used'],row['mentions'],row['cited_urls'],row['position']))
    return rows

def metrics(rows):
    counts=Counter(n for row in rows for n in set(row['mentions']))
    amount=sum(counts.values())
    positions=[row['position'] for row in rows if row['position'] is not None]
    citations=sum(any(cited(u) for u in r['cited_urls']) for r in rows)
    return {'answers':len(rows),'prompts':len({r['id'] for r in rows}),'brand_mentions':counts[BRAND],
      'mention_rate':counts[BRAND]/len(rows) if rows else None,'citing_answers':citations,
      'citation_rate':citations/len(rows) if rows else None,'vendor_counts':dict(counts),
      'share_of_voice':counts[BRAND]/amount if amount else None,
      'mean_explicit_position':sum(positions)/len(positions) if positions else None,'ranked_answers':len(positions)}

def summarize(rows,period,end):
    days={'weekly':7,'monthly':30}[period]
    groups=defaultdict(lambda:[[],[]])
    for r in rows:
        age=(end-dt.datetime.fromisoformat(r['timestamp']).date()).days
        if 0<=age<2*days:
            key=tuple(r[k] for k in ['channel','surface','model','language','location','type','search_available','search_used'])
            groups[key][age//days].append(r)
    out=[]
    for key,(now,prior) in sorted(groups.items()):
        common={r['id'] for r in now}&{r['id'] for r in prior}
        gaps=[]
        for ident in sorted({r['id'] for r in now}):
            sample=[r for r in now if r['id']==ident]
            if not any(cited(u) for r in sample for u in r['cited_urls']):
                gaps.append({'id':ident,'intent':sample[0]['intent'],'target':sample[0]['target'],'answers':len(sample)})
        out.append({'segment':list(key),'current':metrics(now),'previous':metrics(prior),
                    'matched_current':metrics([r for r in now if r['id'] in common]),
                    'matched_previous':metrics([r for r in prior if r['id'] in common]),'uncited_prompts':gaps})
    return out

def report(period):
    end=dt.datetime.now(UTC).date()
    data=summarize(observations(),period,end)
    folder=PRIVATE/'reports';folder.mkdir(parents=True,exist_ok=True)
    file=folder/(str(end)+'-'+period)
    file.with_suffix('.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
    lines=['# AI visibility · '+period+' · '+str(end)+' UTC','']
    if not data:lines.append('No observations available. Visibility and share of voice are unmeasured.')
    for s in data:
        lines.extend(['## '+' / '.join(s['segment']),''])
        for label in ['current','previous','matched_current','matched_previous']:
            lines.append('- '+label+' '+json.dumps(s[label],ensure_ascii=False))
        lines.extend(['','Uncited prompt IDs for review · '+', '.join(r['id'] for r in s['uncited_prompts']),''])
    with file.with_suffix('.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow('end channel surface model language location type search_available search_used period vendor answers mentions share_of_voice'.split())
        for segment in data:
            safe=[chr(39)+v if v.lstrip().startswith(('=','+','-','@')) else v for v in segment['segment']]
            for label in ('current','previous'):
                sample=segment[label]
                if not sample['answers']:continue
                total=sum(sample['vendor_counts'].values())
                for name in ALIASES:
                    count=sample['vendor_counts'].get(name,0)
                    writer.writerow([end,*safe,label,name,sample['answers'],count,count/total if total else ''])
    file.with_suffix('.md').write_text('\n'.join(lines))
    print(file.with_suffix('.md'),len(data),'segments')

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('action',choices=['weekly','monthly','import','api','validate'])
    parser.add_argument('--provider',choices=list(PROVIDERS))
    parser.add_argument('--ids');parser.add_argument('--model')
    parser.add_argument('--file',type=Path)
    parser.add_argument('--approve-api-cost',action='store_true')
    parser.add_argument('--repeat',type=int,default=1)
    args=parser.parse_args()
    os.umask(0o077)
    bank=questions()
    if args.action=='api':run_api(args,bank)
    elif args.action=='import':
        require(args.file and args.file.is_file(),'Specify a manual CSV with --file')
        import_manual(args.file,bank)
    elif args.action=='validate':
        rows=csv_rows(DOCS/'AI_OWNER_QUESTIONS.csv')
        require({r['vendor'] for r in csv_rows(DOCS/'AI_COMPETITOR_TRACKING.csv')}==set(ALIASES)-{BRAND},'Vendor mismatch')
        require([r['query'] for r in csv_rows(DOCS/'AI_MANUAL_TEST.csv')]==[r['query'] for r in bank.values()],'Manual template mismatch')
        require(len(rows)==len({r['query'] for r in rows})==200,'Expected 200 unique questions')
        require(Counter(r['language'] for r in bank.values())=={'en':50,'hi':50},'Language balance')
        require([r for r in rows if r['benchmark']=='yes']==list(bank.values()),'Benchmark mismatch')
        require(all(r['target'] in json.loads(Path('dist/routes.json').read_text())['paths'] for r in rows),'Missing target')
        print('200 owner questions and 100 balanced benchmark prompts validated')
    else:report(args.action)

if __name__=='__main__':
    try: main()
    except (ValueError,KeyError) as exc:raise SystemExit(str(exc))

