import { execFile } from "node:child_process";
import { mkdir,lstat,readdir,writeFile } from "node:fs/promises";
import { join,resolve } from "node:path";

const git=(cwd,args)=>new Promise((resolveRun,reject)=>execFile('git',['-C',cwd,...args],(error,stdout,stderr)=>error?reject(new Error(stderr||error.message)):resolveRun(stdout)));

export async function createFixtureRepository(root){
  const target=resolve(root);
  // Never delete or overwrite a pre-existing non-empty directory.
  try { await mkdir(target); } catch (error) { if (error.code !== 'EEXIST') throw error; }
  const info = await lstat(target);
  if (!info.isDirectory() || info.isSymbolicLink() || (await readdir(target)).length) throw new Error('Fixture requires an empty, non-symlink directory. No existing files were removed.');
  await git(target,['init','-b','main']);
  await git(target,['config','user.name','Fixture Author']);
  await git(target,['config','user.email','fixture@example.test']);
  await writeFile(join(target,'README.md'),'# Synthetic fixture\n');
  await git(target,['add','.']);
  await git(target,['commit','-m','Initial fixture']);
  await writeFile(join(target,'README.md'),'# Synthetic fixture\n\nSecond synthetic revision.\n');
  await writeFile(join(target,'app.js'),'export const value = 1;\n');
  await git(target,['add','.']);
  await git(target,['commit','-m','Add example application']);
  await git(target,['tag','v1.0.0']);
  await git(target,['checkout','-b','feature/notes']);
  await writeFile(join(target,'notes.md'),'Synthetic milestone notes.\n');
  await git(target,['add','.']);
  await git(target,['commit','-m','Milestone notes']);
  await git(target,['checkout','main']);
  return target;
}
