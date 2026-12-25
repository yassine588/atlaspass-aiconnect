// Standalone Node HTTP server exposing AtlasPass MCP at /api/mcp and discovery card at /.well-known/mcp/server-card.json.

import { createServer } from 'node:http';
import { handleMcpRequest, handleServerCardRequest } from './mcpHandlers.mjs';

const PORT = Number(process.env.PORT ?? 7200);

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url ?? '/', `http://localhost:${PORT}`);

  if (pathname === '/.well-known/mcp/server-card.json') {
    handleServerCardRequest(res, `http://localhost:${PORT}/api/mcp`);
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

  res.writeHead(404, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found', mcp: '/api/mcp', card: '/.well-known/mcp/server-card.json' }));
});

server.listen(PORT, () => {
  console.log(`AtlasPass MCP server listening on http://localhost:${PORT}/api/mcp`);
  console.log(`Discovery card: http://localhost:${PORT}/.well-known/mcp/server-card.json`);
});
