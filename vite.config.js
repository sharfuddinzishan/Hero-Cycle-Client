import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

// Component files are .js but contain JSX, like in Create React App
const jsxInJs = {
    name: 'jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
        if (!id.includes('/src/') || !id.endsWith('.js')) return null;
        return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } });
    }
};

export default defineConfig({
    plugins: [jsxInJs, react()]
});
