// Custom AI Connect result cards (`renderToolResults`) and rich approval preview cards (`approvalDetails`).

import type { ReactNode } from 'react';
import type { ToolCall } from '@tensorpass/aiconnect';
import type { ChatTurn } from '@tensorpass/aiconnect-react';
import { estimateTripBudget, STAYS, TOOL_NAMES } from '../data/stays.mjs';
import type { Stay } from '../data/stays.mjs';
import type { CopyBundle } from '../i18n/copy.ts';

function extractReturnedStays(turn: ChatTurn): Stay[] {
  const byId = new Map<string, Stay>();
  for (const { call, result } of turn.tools) {
    if (!result || result.startsWith('Tool error:')) {
      continue;
    }
    if (call.name !== TOOL_NAMES.SEARCH_STAYS && call.name !== TOOL_NAMES.GET_STAY_DETAILS) {
      continue;
    }
    try {
      const parsed = JSON.parse(result) as Stay | Stay[];
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        if (item && typeof item.id === 'string' && typeof item.name === 'string') {
          byId.set(item.id, item);
        }
      }
    } catch {
      // Ignore malformed tool payloads returned by custom servers.
    }
  }
  return [...byId.values()];
}

function orderedMentionedStays(turn: ChatTurn): Stay[] {
  const answer = turn.answer.toLowerCase();
  const candidates = extractReturnedStays(turn);
  const mentioned = candidates
    .map((stay) => {
      const byName = answer.indexOf(stay.name.toLowerCase());
      const byCity = answer.indexOf(stay.city.toLowerCase());
      const position = byName >= 0 ? byName : byCity;
      return { stay, position };
    })
    .filter(({ position }) => position >= 0)
    .sort((a, b) => a.position - b.position)
    .map(({ stay }) => stay);

  return mentioned.length > 0 ? mentioned : candidates.slice(0, 3);
}

export function createStayResultsRenderer(
  copy: CopyBundle,
  onAskReserve: (stay: Stay) => void,
) {
  return (turn: ChatTurn): ReactNode => {
    const stays = orderedMentionedStays(turn);
    if (stays.length === 0) {
      return null;
    }
    return (
      <ul className="ai-stay-results">
        {stays.map((stay) => (
          <li key={stay.id} className="ai-stay-card">
            <div className="ai-stay-swatch" style={{ background: stay.accentGradient }} aria-hidden="true">
              <span>{stay.emoji}</span>
            </div>
            <div className="ai-stay-body">
              <div className="ai-stay-head">
                <strong>{stay.name}</strong>
                <span className="ai-stay-price">${stay.nightlyUsd}{copy.perNight}</span>
              </div>
              <p className="ai-stay-meta">
                {stay.city}, {stay.country} · ★ {stay.rating.toFixed(1)} · {copy.upToGuests(stay.maxGuests)}
              </p>
              <button
                type="button"
                className="btn-link"
                onClick={() => onAskReserve(stay)}
              >
                {copy.bookWithAi}
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
  };
}

export function createApprovalDetailsRenderer(copy: CopyBundle) {
  return (call: ToolCall): ReactNode => {
    if (call.name === TOOL_NAMES.RESERVE_STAY) {
      const stayId = typeof call.arguments.stayId === 'string' ? call.arguments.stayId : '';
      const stay = STAYS.find((item) => item.id === stayId);
      const nights = Number(call.arguments.nights ?? 1);
      const guests = Number(call.arguments.guests ?? 1);
      const checkIn = typeof call.arguments.checkIn === 'string' ? call.arguments.checkIn : '—';
      const guestName = typeof call.arguments.guestName === 'string' ? call.arguments.guestName : '—';
      if (!stay) {
        return undefined;
      }
      const estimate = estimateTripBudget({ stayId, nights, guests });
      const total = 'budget' in estimate ? `$${estimate.budget.totalUsd}` : '—';
      return (
        <div className="approval-preview">
          <div className="approval-badge" style={{ background: stay.accentGradient }} aria-hidden="true">
            {stay.emoji}
          </div>
          <div className="approval-copy">
            <span className="approval-kicker">{copy.approvalCardReserve}</span>
            <strong>{stay.name} ({stay.city})</strong>
            <span>{checkIn} · {copy.nightsLabel(nights)} · {copy.guestsLabel(guests)}</span>
            <span>{guestName} · <strong>{total}</strong></span>
          </div>
        </div>
      );
    }

    if (call.name === TOOL_NAMES.CANCEL_RESERVATION) {
      const id = typeof call.arguments.reservationId === 'string' ? call.arguments.reservationId : '—';
      return (
        <div className="approval-preview approval-preview-danger">
          <div className="approval-copy">
            <span className="approval-kicker">{copy.approvalCardCancel}</span>
            <strong>{id}</strong>
          </div>
        </div>
      );
    }

    return undefined;
  };
}
