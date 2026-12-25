// Shared stateless Streamable HTTP MCP handlers for both Vite dev/preview middleware and server/mcp.mjs.

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import {
  ATLAS_TOOLS,
  estimateTripBudget,
  getStayDetails,
  searchStays,
  TOOL_NAMES,
  validateReservation,
} from '../src/data/stays.mjs';

const reservations = new Map();
let nextBookingNumber = 1001;

function textResult(payload) {
  return { content: [{ type: 'text', text: JSON.stringify(payload) }] };
}

function errorResult(message) {
  return { isError: true, content: [{ type: 'text', text: message }] };
}

export function createAtlasMcpServer() {
  const server = new Server(
    { name: 'atlaspass-stays', version: '1.0.0' },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: ATLAS_TOOLS }));

  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    const args = params.arguments ?? {};

    switch (params.name) {
      case TOOL_NAMES.SEARCH_STAYS: {
        const result = searchStays(args);
        return 'error' in result ? errorResult(result.error) : textResult(result.stays);
      }
      case TOOL_NAMES.GET_STAY_DETAILS: {
        const result = getStayDetails(args);
        return 'error' in result ? errorResult(result.error) : textResult(result.stay);
      }
      case TOOL_NAMES.ESTIMATE_TRIP_BUDGET: {
        const result = estimateTripBudget(args);
        return 'error' in result ? errorResult(result.error) : textResult(result.budget);
      }
      case TOOL_NAMES.RESERVE_STAY: {
        const result = validateReservation(args);
        if ('error' in result) {
          return errorResult(result.error);
        }
        const id = `AP-${nextBookingNumber++}`;
        const saved = {
          id,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          ...result.reservation,
        };
        reservations.set(id, saved);
        return textResult(saved);
      }
      case TOOL_NAMES.CANCEL_RESERVATION: {
        const reservationId = typeof args.reservationId === 'string' ? args.reservationId.trim().toUpperCase() : '';
        const existing = reservations.get(reservationId);
        if (!existing) {
          return errorResult(`Reservation "${reservationId || '(empty)'}" was not found.`);
        }
        const updated = { ...existing, status: 'cancelled' };
        reservations.set(reservationId, updated);
        return textResult(updated);
      }
      default:
        return errorResult(`Unknown tool "${params.name}".`);
    }
  });

  return server;
}

export function buildServerCard(mcpUrl = '/api/mcp') {
  return {
    serverInfo: {
      name: 'atlaspass-stays',
      title: 'AtlasPass Boutique Stays MCP',
      version: '1.0.0',
    },
    transport: {
      type: 'streamable-http',
      endpoint: mcpUrl,
    },
    tools: ATLAS_TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
    })),
  };
}

export async function handleMcpRequest(req, res) {
  const server = createAtlasMcpServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res);
}

export function handleServerCardRequest(res, mcpUrl = '/api/mcp') {
  const body = JSON.stringify(buildServerCard(mcpUrl), null, 2);
  res.writeHead(200, {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': '*',
  });
  res.end(body);
}
