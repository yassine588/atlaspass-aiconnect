import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { handleMcpRequest, handleServerCardRequest } from './server/mcpHandlers.mjs';

const rootDir = dirname(fileURLToPath(import.meta.url));

function atlasMcpPlugin() {
  const attach = (middlewares) => {
    middlewares.use((req, res, next) => {
      const pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
      if (pathname === '/.well-known/mcp/server-card.json') {
        handleServerCardRequest(res, '/api/mcp');
        return;
      }
      if (pathname === '/api/mcp') {
        handleMcpRequest(req, res).catch((error) => {
          console.error(error);
          if (!res.headersSent) {
            res.writeHead(500, { 'content-type': 'application/json' });
            res.end(JSON.stringify({ error: 'Internal MCP server error' }));
          }
        });
        return;
      }
      next();
    });
  };

  return {
    name: 'atlaspass-mcp-middleware',
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), atlasMcpPlugin()],
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        callback: resolve(rootDir, 'callback.html'),
      },
    },
  },
});
