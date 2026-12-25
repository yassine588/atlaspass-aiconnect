// Main AtlasPass app demonstrating all 5 TensorPass AI Connect modules, dual tool transport
// (browser ToolSource or stateless Streamable HTTP MCP server), custom result cards, approval
// gates, optional attachments, dark/light token theming, and EN/FR/AR (RTL) localization.

import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import type { ApprovalMode, ApprovalSetting } from '@tensorpass/aiconnect';
import {
  AiChatInline,
  AiChatPage,
  AiChatPanel,
  AiChatPopup,
  AiConnectProvider,
  AiSearch,
  ConnectButton,
  useAiConnect,
} from '@tensorpass/aiconnect-react';
import type { AiModuleHandle } from '@tensorpass/aiconnect-react';
import { createApprovalDetailsRenderer, createStayResultsRenderer } from './components/StayCards.tsx';
import { REGIONS, STAYS, TOOL_NAMES } from './data/stays.mjs';
import type { Reservation, Stay } from './data/stays.mjs';
import { APP_COPY } from './i18n/copy.ts';
import type { AppLocale, CopyBundle } from './i18n/copy.ts';
import { createBrowserToolSource } from './tools/browserToolSource.ts';

type ModuleForm = 'panel' | 'popup' | 'inline' | 'page' | 'search';
type ThemeMode = 'dark' | 'light';
type TransportMode = 'browser' | 'mcp';

const MODULE_OPTIONS: Array<{ id: ModuleForm; label: string }> = [
  { id: 'panel', label: 'Panel' },
  { id: 'popup', label: 'Popup' },
  { id: 'inline', label: 'Inline' },
  { id: 'page', label: 'Page' },
  { id: 'search', label: 'Search' },
];

const LOCALE_OPTIONS: Array<{ id: AppLocale; label: string }> = [
  { id: 'en', label: 'EN' },
  { id: 'fr', label: 'FR' },
  { id: 'ar', label: 'AR' },
];

const APPROVAL_OPTIONS: Array<{ id: ApprovalMode; label: string }> = [
  { id: 'ask', label: 'Ask' },
  { id: 'auto', label: 'Auto' },
  { id: 'trust', label: 'Trust' },
];

const DEFAULT_SITE_KEY = (import.meta.env.VITE_TENSORPASS_SITE_KEY as string | undefined) ?? '';

function ConnectionStatus({ copy }: { copy: CopyBundle }) {
  const { state, client } = useAiConnect();
  if (state.status === 'connected') {
    return (
      <span className="conn-pill">
        <span className="conn-dot" aria-hidden="true" />
        <span>
          {copy.connectedLabel}: <strong>{state.providerName}</strong>
          {state.model ? ` (${state.model})` : ''}
        </span>
        <button type="button" className="btn-secondary" onClick={() => client.disconnect()}>
          {state.account ? copy.signOutLabel : copy.disconnectLabel}
        </button>
      </span>
    );
  }
  return <ConnectButton />;
}

interface WorkspaceProps {
  copy: CopyBundle;
  locale: AppLocale;
  setLocale: (next: AppLocale) => void;
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  siteKey: string;
  onSaveSiteKey: (next: string) => void;
}

function AtlasWorkspace({
  copy,
  locale,
  setLocale,
  theme,
  setTheme,
  siteKey,
  onSaveSiteKey,
}: WorkspaceProps) {
  const { state } = useAiConnect();
  const [form, setForm] = useState<ModuleForm>('panel');
  const [approvalMode, setApprovalMode] = useState<ApprovalMode>('ask');
  const [transport, setTransport] = useState<TransportMode>('browser');
  const [attachmentsOn, setAttachmentsOn] = useState(true);
  const [regionFilter, setRegionFilter] = useState<string>('ALL');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [keyInput, setKeyInput] = useState(siteKey);

  const nextIdRef = useRef(1001);
  const reservationsRef = useRef<Reservation[]>([]);
  reservationsRef.current = reservations;

  const moduleRef = useRef<AiModuleHandle>(null);

  useEffect(() => {
    setKeyInput(siteKey);
  }, [siteKey]);

  const browserTools = useMemo(
    () => createBrowserToolSource({
      getAll: () => reservationsRef.current,
      create: (input) => {
        const created: Reservation = {
          id: `AP-${nextIdRef.current++}`,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
          ...input,
        };
        setReservations((prev) => [created, ...prev]);
        return created;
      },
      cancel: (reservationId) => {
        const existing = reservationsRef.current.find((item) => item.id === reservationId);
        if (!existing) {
          return null;
        }
        const updated: Reservation = { ...existing, status: 'cancelled' };
        setReservations((prev) => prev.map((item) => (item.id === reservationId ? updated : item)));
        return updated;
      },
    }),
    [],
  );

  const approval: ApprovalSetting = useMemo(
    () => ({
      mode: approvalMode,
      rules: [
        { tool: TOOL_NAMES.RESERVE_STAY, effect: 'ask' },
        { tool: TOOL_NAMES.CANCEL_RESERVATION, effect: 'ask' },
      ],
    }),
    [approvalMode],
  );

  const askAboutStay = (stay: Stay) => {
    moduleRef.current?.ask(`Tell me about ${stay.name} in ${stay.city} (${stay.id}) and estimate a 3-night trip for 2 guests.`);
  };

  const askReserveStay = (stay: Stay) => {
    moduleRef.current?.ask(
      `Reserve ${stay.name} (${stay.id}) for 2 guests starting 2027-05-10 for 3 nights under the name Alex Rivera.`,
    );
  };

  const askCancelReservation = (id: string) => {
    moduleRef.current?.ask(`Cancel reservation ${id}.`);
  };

  const renderToolResults = useMemo(
    () => createStayResultsRenderer(copy, askReserveStay),
    [copy],
  );
  const approvalDetails = useMemo(
    () => createApprovalDetailsRenderer(copy),
    [copy],
  );

  const moduleProps = {
    ref: moduleRef,
    title: copy.moduleTitle,
    intro: copy.moduleIntro,
    placeholder: copy.modulePlaceholder,
    system: copy.system,
    suggestions: copy.suggestions,
    toolLabels: copy.toolLabels,
    approval,
    approvalDetails,
    renderToolResults,
    credit: true as const,
    footer: <span>{copy.footerNote}</span>,
    ...(transport === 'mcp' ? { mcp: '/api/mcp' } : { tools: browserTools }),
    ...(attachmentsOn ? { attachments: {} } : {}),
  };

  const visibleStays = regionFilter === 'ALL'
    ? STAYS
    : STAYS.filter((stay) => stay.region === regionFilter);

  const handleSiteKeySubmit = (event: FormEvent) => {
    event.preventDefault();
    onSaveSiteKey(keyInput.trim());
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">A</div>
          <div className="brand-text">
            <strong>{copy.brand}</strong>
            <span>{copy.tagline}</span>
          </div>
        </div>
        <div className="topbar-actions">
          <ConnectionStatus copy={copy} />
          {form === 'panel' ? <AiChatPanel {...moduleProps} /> : null}
          {form === 'page' ? <AiChatPage {...moduleProps} /> : null}
        </div>
      </header>

      <nav className="controls-bar" aria-label="Playground controls">
        <div className="control-group">
          <span className="control-label">{copy.moduleLabel}</span>
          <div className="seg">
            {MODULE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form === opt.id ? 'active' : ''}
                onClick={() => setForm(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">{copy.languageLabel}</span>
          <div className="seg">
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={locale === opt.id ? 'active' : ''}
                onClick={() => setLocale(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">{copy.themeLabel}</span>
          <div className="seg">
            <button
              type="button"
              className={theme === 'dark' ? 'active' : ''}
              onClick={() => setTheme('dark')}
            >
              {copy.darkLabel}
            </button>
            <button
              type="button"
              className={theme === 'light' ? 'active' : ''}
              onClick={() => setTheme('light')}
            >
              {copy.lightLabel}
            </button>
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">{copy.approvalLabel}</span>
          <div className="seg">
            {APPROVAL_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={approvalMode === opt.id ? 'active' : ''}
                onClick={() => setApprovalMode(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">{copy.transportLabel}</span>
          <div className="seg">
            <button
              type="button"
              className={transport === 'browser' ? 'active' : ''}
              onClick={() => setTransport('browser')}
            >
              {copy.browserToolsLabel}
            </button>
            <button
              type="button"
              className={transport === 'mcp' ? 'active' : ''}
              onClick={() => setTransport('mcp')}
            >
              {copy.mcpServerLabel}
            </button>
          </div>
        </div>

        <div className="control-group">
          <span className="control-label">{copy.attachmentsLabel}</span>
          <div className="seg">
            <button
              type="button"
              className={attachmentsOn ? 'active' : ''}
              onClick={() => setAttachmentsOn(true)}
            >
              {copy.onLabel}
            </button>
            <button
              type="button"
              className={!attachmentsOn ? 'active' : ''}
              onClick={() => setAttachmentsOn(false)}
            >
              {copy.offLabel}
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <section className="hero">
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroLead}</p>
          {state.status !== 'connected' ? (
            <p className="hero-hint">{copy.noWalletHint}</p>
          ) : null}
        </section>

        {form === 'search' ? (
          <section className="module-stage">
            <AiSearch {...moduleProps} />
          </section>
        ) : null}

        {form === 'inline' ? (
          <section className="module-stage">
            <AiChatInline {...moduleProps} />
          </section>
        ) : null}

        <section>
          <div className="section-head">
            <h2>{copy.catalogTitle}</h2>
            <div className="filter-pills">
              <button
                type="button"
                className={`pill ${regionFilter === 'ALL' ? 'active' : ''}`}
                onClick={() => setRegionFilter('ALL')}
              >
                {copy.allRegions}
              </button>
              {REGIONS.map((region) => (
                <button
                  key={region}
                  type="button"
                  className={`pill ${regionFilter === region ? 'active' : ''}`}
                  onClick={() => setRegionFilter(region)}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div className="stays-grid">
            {visibleStays.map((stay) => (
              <article key={stay.id} className="stay-card">
                <div className="stay-banner" style={{ background: stay.accentGradient }}>
                  <span className="stay-emoji" aria-hidden="true">{stay.emoji}</span>
                  <span className="stay-rating">★ {stay.rating.toFixed(1)}</span>
                </div>
                <div className="stay-body">
                  <div className="stay-title-row">
                    <h3>{stay.name}</h3>
                    <span className="stay-price">${stay.nightlyUsd}{copy.perNight}</span>
                  </div>
                  <div className="stay-meta">
                    {stay.city}, {stay.country} · {copy.upToGuests(stay.maxGuests)}
                  </div>
                  <div className="stay-tags">
                    <span className="stay-tag">{stay.vibe}</span>
                    {stay.highlights.slice(0, 2).map((item) => (
                      <span key={item} className="stay-tag">{item}</span>
                    ))}
                  </div>
                  <div className="stay-actions">
                    <button type="button" className="btn-secondary" onClick={() => askAboutStay(stay)}>
                      {copy.askAboutStay}
                    </button>
                    <button type="button" className="btn" onClick={() => askReserveStay(stay)}>
                      {copy.bookWithAi}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel-card">
          <h2>{copy.reservationsTitle}</h2>
          {reservations.length === 0 ? (
            <p className="muted">{copy.reservationsEmpty}</p>
          ) : (
            <div className="reservations-list">
              {reservations.map((item) => (
                <div key={item.id} className="reservation-row">
                  <div>
                    <strong>{item.id}</strong> — {item.stayName} ({item.city})
                    <div className="stay-meta">
                      {item.checkIn} · {copy.nightsLabel(item.nights)} · {copy.guestsLabel(item.guests)} · {item.guestName} · <strong>${item.totalUsd}</strong>
                    </div>
                  </div>
                  <div className="topbar-actions">
                    <span className={`reservation-status ${item.status === 'confirmed' ? 'status-confirmed' : 'status-cancelled'}`}>
                      {item.status === 'confirmed' ? copy.statusConfirmed : copy.statusCancelled}
                    </span>
                    {item.status === 'confirmed' ? (
                      <button type="button" className="btn-danger" onClick={() => askCancelReservation(item.id)}>
                        {copy.cancelViaAi}
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel-card">
          <details className="settings-details">
            <summary>{copy.sdkSettingsTitle}</summary>
            <div className="settings-grid">
              <div>
                <div className="control-label">{copy.siteKeyLabel}</div>
                <form className="site-key-form" onSubmit={handleSiteKeySubmit}>
                  <input
                    type="text"
                    value={keyInput}
                    placeholder={copy.siteKeyPlaceholder}
                    onChange={(event) => setKeyInput(event.target.value)}
                  />
                  <button type="submit" className="btn-secondary">{copy.siteKeyApply}</button>
                </form>
                <p className="muted" style={{ marginTop: '0.4rem' }}>{copy.siteKeyHint}</p>
              </div>
              <div>
                <div className="control-label">{copy.activeTransportLabel}</div>
                <p className="muted" style={{ marginTop: '0.35rem' }}>
                  <code>{transport === 'mcp' ? '/api/mcp (Streamable HTTP)' : 'Browser ToolSource (in-memory)'}</code>
                </p>
                <div className="control-label" style={{ marginTop: '0.75rem' }}>{copy.discoveryLabel}</div>
                <p className="muted" style={{ marginTop: '0.35rem' }}>
                  <a href="/.well-known/mcp/server-card.json" target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>
                    /.well-known/mcp/server-card.json
                  </a>
                </p>
              </div>
            </div>
          </details>
        </section>
      </main>

      {form === 'popup' ? <AiChatPopup {...moduleProps} /> : null}
    </div>
  );
}

export function App() {
  const [locale, setLocale] = useState<AppLocale>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [siteKey, setSiteKey] = useState(DEFAULT_SITE_KEY);

  const copy = APP_COPY[locale];

  const client = useMemo(
    () => new AiConnect(siteKey ? { siteKey } : {}),
    [siteKey],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = copy.dir;
    document.documentElement.setAttribute('data-theme', theme);
  }, [locale, copy.dir, theme]);

  return (
    <AiConnectProvider client={client} locale={locale}>
      <AtlasWorkspace
        copy={copy}
        locale={locale}
        setLocale={setLocale}
        theme={theme}
        setTheme={setTheme}
        siteKey={siteKey}
        onSaveSiteKey={setSiteKey}
      />
    </AiConnectProvider>
  );
}
