import { spawnSync } from 'node:child_process';
const base=process.env.PAGES_BASE || '/tamplate-1/';
const result=spawnSync(process.execPath,['node_modules/astro/astro.js','build'],{stdio:'inherit',env:{...process.env,BASE_PATH:base,OUT_DIR:'./docs',ASTRO_TELEMETRY_DISABLED:'1',TEMPLATE_ID:''}});process.exit(result.status??1);
