import { spawnSync } from 'node:child_process';
const id=process.argv[2];
if(!['wealth','clinic','cafe','studio','creator'].includes(id)){console.error('Usage: npm run build:client -- wealth|clinic|cafe|studio|creator');process.exit(1)}
const result=spawnSync(process.execPath,['node_modules/astro/astro.js','build'],{stdio:'inherit',env:{...process.env,TEMPLATE_ID:id,BASE_PATH:'/',OUT_DIR:'./client-build/'+id,ASTRO_TELEMETRY_DISABLED:'1'}});process.exit(result.status??1);
