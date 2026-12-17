import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // './' makes the built site work from any sub-path, e.g. GitHub Pages at
  // username.github.io/russian-a1/. Without it, the built files would look for
  // /assets/... at the domain root and fail to load.
  base: './',
});
