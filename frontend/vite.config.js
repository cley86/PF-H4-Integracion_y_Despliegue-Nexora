import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({command,mode})=>{
 const env={...loadEnv(mode,process.cwd(),''),...process.env};
 if(command==='build'&&(!env.VITE_API_URL||!/^https:\/\/[^/]+\/api\/?$/.test(env.VITE_API_URL)))throw new Error('VITE_API_URL debe ser una URL HTTPS de producción terminada en /api');
 return {plugins:[react()]};
});
