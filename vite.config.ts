import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Để deploy lên GitHub Pages ở subpath, đổi base thành '/ten-repo/' nếu cần.
  // Vercel / Netlify để mặc định '/' là chạy.
  base: '/',
});
