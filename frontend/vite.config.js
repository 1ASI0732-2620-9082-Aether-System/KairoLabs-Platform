import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: { watch: { ignored: ['**/public/*.mp4', '**/evidence/**'] } },
});
