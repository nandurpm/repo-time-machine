/*
 * ============================================================
 * FILE: fixtures.mjs
 * PURPOSE: Provides deterministic synthetic fixtures for Repository Time Machine's demonstrations and regression tests.
 * ============================================================
 */

import { execFile } from "node:child_process";
import { mkdir,rm,writeFile } from "node:fs/promises";
import { join,resolve } from "node:path";

const git=(cwd,args)=>new Promise((resolveRun,reject)=>execFile('git',['-C',cwd,...args],(error,stdout,stderr)=>error?reject(new Error(stderr||error.message)):resolveRun(stdout)));

export async function createFixtureRepository(root){
  const target=resolve(root);
  await rm(target,{recursive:true,force:true});
  await mkdir(target,{recursive:true});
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
