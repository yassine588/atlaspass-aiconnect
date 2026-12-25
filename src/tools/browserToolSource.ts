// Browser-backed ToolSource synced with live React reservation state so static deployments work out of the box
// while AI Connect tool calls immediately update the Reservations panel.

import { toolError } from '@tensorpass/aiconnect';
import type { ToolSource } from '@tensorpass/aiconnect';
import {
  ATLAS_TOOLS,
  estimateTripBudget,
  getStayDetails,
  searchStays,
  TOOL_NAMES,
  validateReservation,
} from '../data/stays.mjs';
import type { Reservation } from '../data/stays.mjs';

export interface ReservationStore {
  getAll: () => Reservation[];
  create: (input: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => Reservation;
  cancel: (reservationId: string) => Reservation | null;
}

export function createBrowserToolSource(store: ReservationStore): ToolSource {
  return {
    listTools: async () => ATLAS_TOOLS,
    async callTool(name, args) {
      switch (name) {
        case TOOL_NAMES.SEARCH_STAYS: {
          const result = searchStays(args);
          return 'error' in result ? toolError(result.error) : JSON.stringify(result.stays);
        }
        case TOOL_NAMES.GET_STAY_DETAILS: {
          const result = getStayDetails(args);
          return 'error' in result ? toolError(result.error) : JSON.stringify(result.stay);
        }
        case TOOL_NAMES.ESTIMATE_TRIP_BUDGET: {
          const result = estimateTripBudget(args);
          return 'error' in result ? toolError(result.error) : JSON.stringify(result.budget);
        }
        case TOOL_NAMES.RESERVE_STAY: {
          const result = validateReservation(args);
          if ('error' in result) {
            return toolError(result.error);
          }
          const created = store.create(result.reservation);
          return JSON.stringify(created);
        }
        case TOOL_NAMES.CANCEL_RESERVATION: {
          const reservationId = typeof args.reservationId === 'string' ? args.reservationId.trim().toUpperCase() : '';
          const updated = store.cancel(reservationId);
          if (!updated) {
            return toolError(`Reservation "${reservationId || '(empty)'}" was not found.`);
          }
          return JSON.stringify(updated);
        }
        default:
          return toolError(`Unknown tool "${name}".`);
      }
    },
  };
}
