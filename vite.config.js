import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = process.env.GITHUB_ACTIONS && repoName && repoName !== `${process.env.GITHUB_REPOSITORY.split('/')[0]}.github.io` ? `/${repoName}/` : '/';
export default defineConfig({ plugins: [react()], base, test: { environment: 'jsdom', setupFiles: './src/test-setup.js' } });
