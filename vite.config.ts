import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
    plugins: [solidPlugin()],
    server: {
        port: 3000,
    },
    resolve: {
        alias: {
            // This is the insurance policy against the GroupCellRenderer error
            '@ag-grid-community/core': 'ag-grid-community'
        }
    },
    optimizeDeps: {
        exclude: ['@ag-grid-community/solid']
    }
});