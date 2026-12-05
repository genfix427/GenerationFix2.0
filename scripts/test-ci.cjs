const { spawnSync }=require('node:child_process');

const npm=process.platform==='win32'?'npm.cmd':'npm';
const result=spawnSync(npm,['test'],{
  cwd:process.cwd(),
  env:{...process.env,NODE_ENV:'test'},
  shell:process.platform==='win32',
  stdio:'inherit'
});

if(result.error)throw result.error;
process.exit(result.status??1);
