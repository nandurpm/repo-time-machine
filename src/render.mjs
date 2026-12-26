import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { createFixtureRepository } from './fixtures.mjs';
import { readRepository } from './git.mjs';
import { analyzeRepository } from './analyze.mjs';
import { reportHtml } from './report.mjs';
import { reportRoute } from './report-route.mjs';

const port = Number(process.env.PORT || 4080);
const fullViewportCss = '<style id="render-full-viewport">html,body{width:100%;min-height:100%;margin:0}body{min-height:100vh}main,.wrap,.app,.container{max-width:none;box-sizing:border-box}@media(max-width:640px){body{min-width:0;overflow-x:hidden}}</style>';

// Never select or serve reports already present in the working directory.
const fixture = await mkdtemp(join(tmpdir(), 'repo-time-machine-host-'));
let analysis;
try {
  await createFixtureRepository(fixture);
  analysis = analyzeRepository(await readRepository(fixture));
  analysis.root = 'Synthetic demo repository';
} finally {
  await rm(fixture, {recursive:true, force:true});
}
const html = reportHtml(analysis).replace('</head>', fullViewportCss + '</head>');
const json = JSON.stringify(analysis, null, 2) + '\n';
createServer((request, response) => {
  const route = reportRoute(request.method, request.url);
  if (!route) { response.writeHead(404); response.end('Report not found'); return; }
  response.writeHead(200, {'Content-Type':route.type, 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'});
  response.end(route.file.endsWith('.json') ? json : html);
}).listen(port, '0.0.0.0', () => console.log(JSON.stringify({port, mode:'synthetic-demo-report-host'})));
