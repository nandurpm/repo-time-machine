import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp,readFile,rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { analyzeRepository,createSnapshot } from "../src/analyze.mjs";
import { createFixtureRepository } from "../src/fixtures.mjs";
import { assertRepository,blameSummary,parseLog,readRepository } from "../src/git.mjs";
import { reportHtml,writeReport } from "../src/report.mjs";

async function fixture(){const root=await mkdtemp(join(tmpdir(),'repo-time-machine-'));await createFixtureRepository(root);return root}

test('parses Git log separators and changed-file statistics',()=>{const parsed=parseLog('\x1eabc\x1fab\x1fAda\x1fada@example.test\x1f2024-01-01T00:00:00Z\x1fInitial\x1fHEAD -> main\n3\t1\tREADME.md');assert.equal(parsed[0].shortHash,'ab');assert.deepEqual(parsed[0].files,[{path:'README.md',additions:3,deletions:1}])});
test('rejects malformed repository paths without mutating anything',async()=>{await assert.rejects(()=>assertRepository('/definitely/not/a/repository'),/not a readable Git working tree/)});
test('aggregates branches, tags, authors, activity, milestones, and files from a temporary fixture repository',async()=>{const root=await fixture();try{const analysis=analyzeRepository(await readRepository(root));assert.equal(analysis.summary.commits,3);assert.equal(analysis.summary.branches,2);assert.equal(analysis.summary.tags,1);assert.equal(analysis.summary.authors,1);assert.ok(analysis.milestones.length>=2);assert.ok(analysis.fileIndex.some(file=>file.path==='README.md'))}finally{await rm(root,{recursive:true,force:true})}});
test('creates snapshots and metadata-only blame summaries',async()=>{const root=await fixture();try{const analysis=analyzeRepository(await readRepository(root)),snapshot=createSnapshot(analysis),blame=await blameSummary(root,'README.md');assert.equal(snapshot.schemaVersion,'repo-time-machine-snapshot/v1');assert.equal(blame.file,'README.md');assert.ok(blame.lines>0);assert.equal('content' in blame,false)}finally{await rm(root,{recursive:true,force:true})}});
test('writes a timeline report with filter, zoom, detail, file evolution, and read-only boundaries',async()=>{const root=await fixture(),out=await mkdtemp(join(tmpdir(),'repo-time-machine-report-'));try{const analysis=analyzeRepository(await readRepository(root)),outputs=await writeReport(analysis,out),html=await readFile(outputs.html,'utf8');for(const text of['Zoomable commit timeline','Commit detail / file evolution','Contributor activity','Milestones and activity hints','Read-only Git metadata analysis'])assert.match(html,new RegExp(text));assert.match(reportHtml(analysis),/data-file/)}finally{await rm(root,{recursive:true,force:true});await rm(out,{recursive:true,force:true})}});

test('fixture refuses a nonempty directory without removing synthetic sentinel',async()=>{
  const root=await mkdtemp(join(tmpdir(),'repo-time-machine-sentinel-'));
  try{
    const {writeFile}=await import('node:fs/promises');
    await writeFile(join(root,'sentinel.txt'),'keep');
    await assert.rejects(()=>createFixtureRepository(root),/empty, non-symlink directory/);
    assert.equal(await readFile(join(root,'sentinel.txt'),'utf8'),'keep');
  }finally{await rm(root,{recursive:true,force:true})}
});

test('report routing only allows exact report paths',async()=>{
  const {reportRoute}=await import('../src/report-route.mjs');
  assert.equal(reportRoute('GET','/').file,'repo-time-machine.html');
  assert.equal(reportRoute('GET','/repo-time-machine.json').file,'repo-time-machine.json');
  for(const path of ['/private.json','/foo/repo-time-machine.json','/repo-time-machine.json?x=1','/../repo-time-machine.json']) assert.equal(reportRoute('GET',path),null);
  assert.equal(reportRoute('POST','/'),null);
});

test('host generates only fresh synthetic report and chooses no existing folder',async()=>{
  const source=await readFile(new URL('../src/render.mjs',import.meta.url),'utf8');
  assert.match(source,/mkdtemp\(join\(tmpdir\(\)/);
  assert.match(source,/await createFixtureRepository\(fixture\)/);
  assert.doesNotMatch(source,/readdir|readFile|createReadStream|findHtml/);
});

test('report renderer escapes attribute quote characters as well as text',async()=>{
  const root=await fixture();try{
    const html=reportHtml(analyzeRepository(await readRepository(root)));
    assert.match(html, /&quot;/);
    assert.match(html, /&#39;/);
  }finally{await rm(root,{recursive:true,force:true})}
});
