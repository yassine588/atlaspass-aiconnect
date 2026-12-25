// Shared boutique stays catalog, validation helpers, and MCP tool definitions used by both the
// browser ToolSource, the stateless Streamable HTTP MCP server, and node:test unit tests.

export const TOOL_NAMES = {
  SEARCH_STAYS: 'search_stays',
  GET_STAY_DETAILS: 'get_stay_details',
  ESTIMATE_TRIP_BUDGET: 'estimate_trip_budget',
  RESERVE_STAY: 'reserve_stay',
  CANCEL_RESERVATION: 'cancel_reservation',
};

/** @type {Array<{id: string, name: string, city: string, country: string, region: string, vibe: string, nightlyUsd: number, maxGuests: number, rating: number, highlights: string[], cancellationPolicy: string, accentGradient: string, emoji: string}>} */
export const STAYS = [
  {
    id: 'dar-sirocco',
    name: 'Dar Sirocco Courtyard',
    city: 'Marrakech',
    country: 'Morocco',
    region: 'Africa',
    vibe: 'design',
    nightlyUsd: 165,
    maxGuests: 4,
    rating: 4.9,
    highlights: ['Heated zellige plunge pool', 'Rooftop Atlas views', 'Private hammam', 'Homemade breakfast'],
    cancellationPolicy: 'Free cancellation up to 7 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #c2410c 0%, #ea580c 50%, #f59e0b 100%)',
    emoji: '🕌',
  },
  {
    id: 'villa-sidi-azure',
    name: 'Villa Sidi Azure',
    city: 'Sidi Bou Said',
    country: 'Tunisia',
    region: 'Africa',
    vibe: 'coastal',
    nightlyUsd: 140,
    maxGuests: 6,
    rating: 4.9,
    highlights: ['Panoramic Gulf of Tunis terrace', 'Blue-shuttered courtyard', 'Mint tea lounge', '5 min to marina'],
    cancellationPolicy: 'Free cancellation up to 5 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #38bdf8 100%)',
    emoji: '🌊',
  },
  {
    id: 'casa-alfama-tiles',
    name: 'Casa Alfama Azulejos',
    city: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    vibe: 'historic',
    nightlyUsd: 185,
    maxGuests: 3,
    rating: 4.8,
    highlights: ['Restored 18th-century tiles', 'Tagus river balcony', 'Tram 28 doorstep', 'Vinyl listening corner'],
    cancellationPolicy: 'Free cancellation up to 7 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #1d4ed8 0%, #4f46e5 55%, #818cf8 100%)',
    emoji: '🚋',
  },
  {
    id: 'kamo-cedar-machiya',
    name: 'Kamo Cedar Machiya',
    city: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    vibe: 'wellness',
    nightlyUsd: 260,
    maxGuests: 4,
    rating: 5.0,
    highlights: ['Hinoki cypress soaking tub', 'Moss tea garden', 'Bikes included', 'Steps from Kamo River'],
    cancellationPolicy: 'Free cancellation up to 14 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #14532d 0%, #15803d 55%, #4ade80 100%)',
    emoji: '🍵',
  },
  {
    id: 'nord-glass-cabin',
    name: 'Nord Glass Aurora Cabin',
    city: 'Reykjavik',
    country: 'Iceland',
    region: 'Europe',
    vibe: 'nature',
    nightlyUsd: 310,
    maxGuests: 2,
    rating: 4.9,
    highlights: ['Heated glass ceiling', 'Geothermal hot tub', 'Zero light pollution', 'EV charger on site'],
    cancellationPolicy: 'Free cancellation up to 14 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #0f172a 0%, #0e7490 55%, #2dd4bf 100%)',
    emoji: '🌌',
  },
  {
    id: 'ravello-lemon-suite',
    name: 'Ravello Lemon Terrace',
    city: 'Amalfi',
    country: 'Italy',
    region: 'Europe',
    vibe: 'coastal',
    nightlyUsd: 290,
    maxGuests: 2,
    rating: 4.8,
    highlights: ['Cliffside lemon grove', 'Private sea-view pergola', 'Aperitivo hour included', 'Cooking class access'],
    cancellationPolicy: 'Free cancellation up to 10 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #a16207 0%, #eab308 55%, #38bdf8 100%)',
    emoji: '🍋',
  },
  {
    id: 'eixample-sun-loft',
    name: 'Eixample Sun Loft',
    city: 'Barcelona',
    country: 'Spain',
    region: 'Europe',
    vibe: 'design',
    nightlyUsd: 210,
    maxGuests: 4,
    rating: 4.7,
    highlights: ['Catalan vaulted ceilings', 'South-facing studio terrace', 'Specialty coffee bar', 'Fiber coworking desk'],
    cancellationPolicy: 'Free cancellation up to 5 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #be185d 0%, #db2777 50%, #fb7185 100%)',
    emoji: '🏛️',
  },
  {
    id: 'clifton-horizon-house',
    name: 'Clifton Horizon House',
    city: 'Cape Town',
    country: 'South Africa',
    region: 'Africa',
    vibe: 'coastal',
    nightlyUsd: 245,
    maxGuests: 6,
    rating: 4.9,
    highlights: ['Atlantic sunset deck', 'Table Mountain backdrop', 'Solar backup power', 'Private chef option'],
    cancellationPolicy: 'Free cancellation up to 7 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #0284c7 100%)',
    emoji: '🌅',
  },
  {
    id: 'ubud-canopy-pavilion',
    name: 'Ubud Canopy Pavilion',
    city: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    vibe: 'wellness',
    nightlyUsd: 130,
    maxGuests: 2,
    rating: 4.8,
    highlights: ['Jungle infinity pool', 'Daily yoga shala', 'Open-air stone bath', 'Organic farm breakfast'],
    cancellationPolicy: 'Free cancellation up to 7 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #064e3b 0%, #059669 55%, #34d399 100%)',
    emoji: '🌴',
  },
  {
    id: 'zermatt-alpine-chalet',
    name: 'Matterhorn Timber Loft',
    city: 'Zermatt',
    country: 'Switzerland',
    region: 'Europe',
    vibe: 'nature',
    nightlyUsd: 340,
    maxGuests: 4,
    rating: 4.9,
    highlights: ['Direct Matterhorn view', 'Wood-burning fireplace', 'Finnish sauna', 'Ski-in locker room'],
    cancellationPolicy: 'Free cancellation up to 14 days before check-in.',
    accentGradient: 'linear-gradient(135deg, #334155 0%, #475569 55%, #94a3b8 100%)',
    emoji: '🏔️',
  },
];

export const REGIONS = ['Africa', 'Europe', 'Asia'];
export const VIBES = ['coastal', 'design', 'historic', 'wellness', 'nature'];

const MAX_NIGHTS = 30;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function toFiniteNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return undefined;
}

export function searchStays(args = {}) {
  const query = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
  const region = typeof args.region === 'string' ? args.region.trim().toLowerCase() : '';
  const vibe = typeof args.vibe === 'string' ? args.vibe.trim().toLowerCase() : '';
  const maxNightlyUsd = args.maxNightlyUsd === undefined ? undefined : toFiniteNumber(args.maxNightlyUsd);
  const guests = args.guests === undefined ? undefined : toFiniteNumber(args.guests);

  if (maxNightlyUsd !== undefined && maxNightlyUsd <= 0) {
    return { error: 'maxNightlyUsd must be a positive number.' };
  }
  if (guests !== undefined && (!Number.isInteger(guests) || guests < 1)) {
    return { error: 'guests must be a whole number of at least 1.' };
  }

  const matches = STAYS.filter((stay) => {
    if (region && stay.region.toLowerCase() !== region) {
      return false;
    }
    if (vibe && stay.vibe.toLowerCase() !== vibe) {
      return false;
    }
    if (maxNightlyUsd !== undefined && stay.nightlyUsd > maxNightlyUsd) {
      return false;
    }
    if (guests !== undefined && stay.maxGuests < guests) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = [
      stay.name,
      stay.city,
      stay.country,
      stay.region,
      stay.vibe,
      ...stay.highlights,
    ].join(' ').toLowerCase();
    return haystack.includes(query);
  });

  return { stays: matches };
}

export function getStayDetails(args = {}) {
  const stayId = typeof args.stayId === 'string' ? args.stayId.trim() : '';
  if (!stayId) {
    return { error: 'stayId is required.' };
  }
  const stay = STAYS.find((item) => item.id === stayId);
  if (!stay) {
    return { error: `No stay found with id "${stayId}".` };
  }
  return { stay };
}

export function estimateTripBudget(args = {}) {
  const stayResult = getStayDetails(args);
  if ('error' in stayResult) {
    return stayResult;
  }
  const nights = toFiniteNumber(args.nights);
  if (nights === undefined || !Number.isInteger(nights) || nights < 1 || nights > MAX_NIGHTS) {
    return { error: `nights must be a whole number between 1 and ${MAX_NIGHTS}.` };
  }
  const guests = args.guests === undefined ? 2 : toFiniteNumber(args.guests);
  if (guests === undefined || !Number.isInteger(guests) || guests < 1) {
    return { error: 'guests must be a whole number of at least 1.' };
  }
  if (guests > stayResult.stay.maxGuests) {
    return { error: `${stayResult.stay.name} accommodates up to ${stayResult.stay.maxGuests} guests.` };
  }
  const flightEstimateUsd = args.flightEstimateUsd === undefined ? 0 : toFiniteNumber(args.flightEstimateUsd);
  if (flightEstimateUsd === undefined || flightEstimateUsd < 0) {
    return { error: 'flightEstimateUsd must be 0 or greater.' };
  }

  const lodgingUsd = stayResult.stay.nightlyUsd * nights;
  const cleaningFeeUsd = Math.round(stayResult.stay.nightlyUsd * 0.25);
  const taxesUsd = Math.round(lodgingUsd * 0.1);
  const flightsTotalUsd = Math.round(flightEstimateUsd * guests);
  const totalUsd = lodgingUsd + cleaningFeeUsd + taxesUsd + flightsTotalUsd;

  return {
    budget: {
      stayId: stayResult.stay.id,
      stayName: stayResult.stay.name,
      city: stayResult.stay.city,
      nights,
      guests,
      nightlyUsd: stayResult.stay.nightlyUsd,
      lodgingUsd,
      cleaningFeeUsd,
      taxesUsd,
      flightsTotalUsd,
      totalUsd,
      perGuestUsd: Math.round(totalUsd / guests),
    },
  };
}

export function validateReservation(args = {}) {
  const stayResult = getStayDetails(args);
  if ('error' in stayResult) {
    return stayResult;
  }
  const checkIn = typeof args.checkIn === 'string' ? args.checkIn.trim() : '';
  if (!ISO_DATE_RE.test(checkIn)) {
    return { error: 'checkIn must be a valid YYYY-MM-DD date.' };
  }
  const parsedDate = new Date(`${checkIn}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== checkIn) {
    return { error: `"${checkIn}" is not a real calendar date.` };
  }
  const nights = toFiniteNumber(args.nights);
  if (nights === undefined || !Number.isInteger(nights) || nights < 1 || nights > MAX_NIGHTS) {
    return { error: `nights must be a whole number between 1 and ${MAX_NIGHTS}.` };
  }
  const guests = args.guests === undefined ? 1 : toFiniteNumber(args.guests);
  if (guests === undefined || !Number.isInteger(guests) || guests < 1 || guests > stayResult.stay.maxGuests) {
    return { error: `guests must be between 1 and ${stayResult.stay.maxGuests} for ${stayResult.stay.name}.` };
  }
  const guestName = typeof args.guestName === 'string' ? args.guestName.trim() : '';
  if (guestName.length < 2) {
    return { error: 'guestName must contain at least 2 characters.' };
  }

  const estimate = estimateTripBudget({ stayId: stayResult.stay.id, nights, guests });
  if ('error' in estimate) {
    return estimate;
  }

  return {
    reservation: {
      stayId: stayResult.stay.id,
      stayName: stayResult.stay.name,
      city: stayResult.stay.city,
      country: stayResult.stay.country,
      checkIn,
      nights,
      guests,
      guestName,
      totalUsd: estimate.budget.totalUsd,
    },
  };
}

export const ATLAS_TOOLS = [
  {
    name: TOOL_NAMES.SEARCH_STAYS,
    title: 'Search stays',
    description: 'Search the AtlasPass boutique stays catalog by keyword, region, vibe, budget, or guest count.',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'City, country, stay name, or highlight keyword.' },
        region: { type: 'string', enum: REGIONS, description: 'Filter by world region.' },
        vibe: { type: 'string', enum: VIBES, description: 'Filter by stay atmosphere.' },
        maxNightlyUsd: { type: 'number', description: 'Maximum nightly rate in USD.' },
        guests: { type: 'integer', minimum: 1, description: 'Minimum guest capacity.' },
      },
    },
  },
  {
    name: TOOL_NAMES.GET_STAY_DETAILS,
    title: 'Get stay details',
    description: 'Return full highlights, capacity, rating, and cancellation policy for one stay.',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        stayId: { type: 'string', enum: STAYS.map((stay) => stay.id), description: 'Identifier of the stay.' },
      },
      required: ['stayId'],
    },
  },
  {
    name: TOOL_NAMES.ESTIMATE_TRIP_BUDGET,
    title: 'Estimate trip budget',
    description: 'Compute lodging, cleaning fee, taxes, optional flights, and per-guest total in USD.',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        stayId: { type: 'string', enum: STAYS.map((stay) => stay.id), description: 'Identifier of the stay.' },
        nights: { type: 'integer', minimum: 1, maximum: MAX_NIGHTS, description: 'Number of nights.' },
        guests: { type: 'integer', minimum: 1, description: 'Number of guests (defaults to 2).' },
        flightEstimateUsd: { type: 'number', minimum: 0, description: 'Optional round-trip flight cost per guest.' },
      },
      required: ['stayId', 'nights'],
    },
  },
  {
    name: TOOL_NAMES.RESERVE_STAY,
    title: 'Reserve a stay',
    description: 'Create a stay reservation for the visitor. Always requires visitor approval before running.',
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        stayId: { type: 'string', enum: STAYS.map((stay) => stay.id), description: 'Identifier of the stay.' },
        checkIn: { type: 'string', description: 'Check-in date in YYYY-MM-DD format.' },
        nights: { type: 'integer', minimum: 1, maximum: MAX_NIGHTS, description: 'Number of nights.' },
        guests: { type: 'integer', minimum: 1, description: 'Number of guests.' },
        guestName: { type: 'string', description: 'Full name for the reservation.' },
      },
      required: ['stayId', 'checkIn', 'nights', 'guests', 'guestName'],
    },
  },
  {
    name: TOOL_NAMES.CANCEL_RESERVATION,
    title: 'Cancel a reservation',
    description: 'Cancel an existing reservation by its confirmation ID. Destructive action requiring approval.',
    annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        reservationId: { type: 'string', description: 'Confirmation ID such as AP-1001.' },
      },
      required: ['reservationId'],
    },
  },
];
