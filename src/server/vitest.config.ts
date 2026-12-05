import {defineConfig} from 'vitest/config';
export default defineConfig({test:{fileParallelism:false,sequence:{concurrent:false},setupFiles:['./tests/isolation.ts'],testTimeout:60000,hookTimeout:60000}});
