import type { ToolDefinition } from '@tensorpass/aiconnect';

export interface Stay {
  id: string;
  name: string;
  city: string;
  country: string;
  region: string;
  vibe: string;
  nightlyUsd: number;
  maxGuests: number;
  rating: number;
  highlights: string[];
  cancellationPolicy: string;
  accentGradient: string;
  emoji: string;
}

export interface ReservationInput {
  stayId: string;
  stayName: string;
  city: string;
  country: string;
  checkIn: string;
  nights: number;
  guests: number;
  guestName: string;
  totalUsd: number;
}

export interface Reservation extends ReservationInput {
  id: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface TripBudget {
  stayId: string;
  stayName: string;
  city: string;
  nights: number;
  guests: number;
  nightlyUsd: number;
  lodgingUsd: number;
  cleaningFeeUsd: number;
  taxesUsd: number;
  flightsTotalUsd: number;
  totalUsd: number;
  perGuestUsd: number;
}

export const TOOL_NAMES: {
  SEARCH_STAYS: string;
  GET_STAY_DETAILS: string;
  ESTIMATE_TRIP_BUDGET: string;
  RESERVE_STAY: string;
  CANCEL_RESERVATION: string;
};

export const STAYS: Stay[];
export const REGIONS: string[];
export const VIBES: string[];
export const ATLAS_TOOLS: ToolDefinition[];

export function searchStays(args?: Record<string, unknown>): { stays: Stay[] } | { error: string };
export function getStayDetails(args?: Record<string, unknown>): { stay: Stay } | { error: string };
export function estimateTripBudget(args?: Record<string, unknown>): { budget: TripBudget } | { error: string };
export function validateReservation(
  args?: Record<string, unknown>,
): { reservation: ReservationInput } | { error: string };
