import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { PassThrough } from 'node:stream';
import App from './App.jsx';
export * from './data/catalog.js';
export * from './lib/head.js';
export function render(path) {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    let html = '';
    output
      .setEncoding('utf8')
      .on('data', (chunk) => (html += chunk))
      .on('end', () => resolve(html))
      .on('error', reject);
    const stream = renderToPipeableStream(
      <StaticRouter location={path}>
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          stream.pipe(output);
        },
        onError: reject,
      },
    );
  });
}
