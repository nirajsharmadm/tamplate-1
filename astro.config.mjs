import { defineConfig } from 'astro/config';
export default defineConfig({ output:'static', base:process.env.BASE_PATH || '/', build:{format:'directory'}, outDir:process.env.OUT_DIR || './dist', compressHTML:true, devToolbar:{enabled:false} });
