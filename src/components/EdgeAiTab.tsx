import {
  Activity,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileJson,
  HardDriveDownload,
  KeyRound,
  Search,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { VAULT_EVENTS, VaultEvent } from '../data/sovereignData';

type HealthEventType = 'none' | 'smudge' | 'nudged' | 'rtsp_drop';

const QUICK_FILTERS = ['after 10 PM', 'delivery', 'shutter', 'person'] as const;

export function EdgeAiTab() {
  // Interactive Edge AI toggles
  const [personVehicleFilter, setPersonVehicleFilter] = useState(true);
  const [dpdpFaceBlur, setDpdpFaceBlur] = useState(true);
  const [fovDriftEnabled, setFovDriftEnabled] = useState(true);

  // Camera Health & FOV Drift simulator
  const [simulatedHealth, setSimulatedHealth] = useState<HealthEventType>('none');

  // Opt-In BYOK Scene Captions
  const [byokEnabled, setByokEnabled] = useState(false);
  const [byokKey, setByokKey] = useState('');
  const [showByokKey, setShowByokKey] = useState(false);
  const [zeroDataRetention, setZeroDataRetention] = useState(true);

  // Natural-language Vault Search
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuickChip, setActiveQuickChip] = useState<string | null>(null);
  const [expandedEventId, setExpandedEventId] = useState<string | null>('evt-901');

  // Dynamic storage calculation (baseline: 42 GB/day raw 24×7 across 3 cameras)
  const rawDailyGb = 42.0;
  const savingsPct = useMemo(() => {
    let pct = 12; // basic motion gating baseline
    if (personVehicleFilter) pct += 74;
    if (fovDriftEnabled) pct += 4;
    return Math.min(94, pct);
  }, [personVehicleFilter, fovDriftEnabled]);

  const projectedDailyGb = useMemo(() => {
    const base = rawDailyGb * (1 - savingsPct / 100);
    // DPDP face blur re-encodes with negligible size delta (~0.1 GB)
    return Math.max(0.8, Number((base + (dpdpFaceBlur ? 0.1 : 0)).toFixed(1)));
  }, [savingsPct, dpdpFaceBlur]);

  const projectedMonthlyGb = Number((projectedDailyGb * 30).toFixed(0));

  const filteredEvents = useMemo(() => {
    const q = (activeQuickChip ?? searchQuery).trim().toLowerCase();
    if (!q) return VAULT_EVENTS;

    if (q === 'after 10 pm' || q.includes('after 10') || q.includes('night')) {
      return VAULT_EVENTS.filter((evt) => evt.hour24 >= 22 || evt.hour24 < 6);
    }

    return VAULT_EVENTS.filter((evt) => {
      const hay = [
        evt.camera,
        evt.brand,
        evt.label,
        evt.summary,
        evt.dateLabel,
        evt.timeShort,
        evt.cloudProvider,
        evt.caption ?? '',
        evt.afterHours ? 'after hours night' : '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, activeQuickChip]);

  const handleQuickChip = (chip: string) => {
    if (activeQuickChip === chip) {
      setActiveQuickChip(null);
      setSearchQuery('');
    } else {
      setActiveQuickChip(chip);
      setSearchQuery(chip);
    }
  };

  const healthAlertDetails: Record<
    Exclude<HealthEventType, 'none'>,
    { title: string; detail: string; metric: string; severity: string }
  > = {
    smudge: {
      title: 'Lens Smudge Detected — Tapo C220 Shop Entrance',
      detail: 'High-frequency contrast dropped in upper-left quadrant over 15 consecutive frames.',
      metric: 'Sharpness score: -41% vs baseline',
      severity: 'Maintenance Recommended',
    },
    nudged: {
      title: 'FOV Drift Alert — CP Plus DVR Shutter',
      detail: 'Anchor geometry shifted following shutter vibration; lock edge may leave frame.',
      metric: 'Horizontal shift: 6.4° tilt',
      severity: 'Re-align Bracket',
    },
    rtsp_drop: {
      title: 'RTSP Stream Drop — Hikvision NVR Cash Counter',
      detail: 'Local Edge Worker engaged encrypted offline ring buffer until LAN link recovers.',
      metric: 'Drop window: 14s · 0 frames lost',
      severity: 'Auto-Recovering',
    },
  };

  return (
    <div className="space-y-8 pb-8 animate-panel-in">
      {/* Header + Dynamic Storage Savings Summary */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-7">
          <div>
            <div className="text-xs font-medium text-cyan-400">Privacy-First Edge Intelligence</div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              On-Device Filtering, DPDP Redaction & Drift Detection
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Toggle local Edge AI stages below to preview how on-device LiteRT / ONNX gating keeps
              cloud vault storage tiny while keeping bystander faces out of raw uploads.
            </p>
          </div>

          <div className="mt-6 divide-y divide-slate-800/80 border-t border-slate-800">
            {/* Control 1 */}
            <div className="flex items-center justify-between gap-4 py-4">
              <div>
                <div className="text-sm font-semibold text-white">
                  Local Person / Vehicle Filtering
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Runs on-device via LiteRT / ONNX to drop empty shadow, pet, and headlight clips.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={personVehicleFilter}
                aria-label="Local Person and Vehicle Filtering"
                onClick={() => setPersonVehicleFilter((v) => !v)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  personVehicleFilter ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                    personVehicleFilter ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Control 2 */}
            <div className="flex items-center justify-between gap-4 py-4">
              <div>
                <div className="text-sm font-semibold text-white">
                  DPDP-Safe Bystander Face Blur
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Blurs non-enrolled faces in memory before clips are uploaded to your own cloud.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dpdpFaceBlur}
                aria-label="DPDP-Safe Bystander Face Blur"
                onClick={() => setDpdpFaceBlur((v) => !v)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  dpdpFaceBlur ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                    dpdpFaceBlur ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Control 3 */}
            <div className="flex items-center justify-between gap-4 pt-4">
              <div>
                <div className="text-sm font-semibold text-white">
                  Camera Health & FOV Drift Detection
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Detects lens smudge, nudged angles, and RTSP drops without sending continuous video.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={fovDriftEnabled}
                aria-label="Camera Health and FOV Drift Detection"
                onClick={() => setFovDriftEnabled((v) => !v)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  fovDriftEnabled ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                    fovDriftEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Dynamic Storage Savings Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-emerald-400">
                Estimated Storage Savings
              </span>
              <HardDriveDownload className="h-4 w-4 text-emerald-400" />
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-bold tracking-tight text-white tabular-nums">
                ~{savingsPct}%
              </span>
              <span className="text-sm text-slate-400">saved vs 24×7 cloud</span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Modeled across 3 standard 1080p cameras (42.0 GB/day raw upload vs. Edge-gated clips
              stored in your Google Drive / OneDrive / S3).
            </p>

            {/* Clean comparative bars */}
            <div className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Raw 24×7 Stream Upload</span>
                  <span className="font-mono text-slate-300 tabular-nums">
                    {rawDailyGb.toFixed(1)} GB/day
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-full rounded-full bg-slate-500/70" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-emerald-300">SovereignCam Edge-Gated</span>
                  <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                    {projectedDailyGb.toFixed(1)} GB/day
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${Math.max(4, (projectedDailyGb / rawDailyGb) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
            <div>
              <div className="text-slate-400">30-Day Vault Usage</div>
              <div className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {projectedMonthlyGb} GB
              </div>
            </div>
            <div>
              <div className="text-slate-400">DPDP Redaction State</div>
              <div className="mt-1 flex items-center gap-1.5 font-medium">
                <ShieldCheck
                  className={`h-4 w-4 ${dpdpFaceBlur ? 'text-emerald-400' : 'text-amber-400'}`}
                />
                <span className={dpdpFaceBlur ? 'text-emerald-300' : 'text-amber-300'}>
                  {dpdpFaceBlur ? 'Active pre-upload' : 'Paused'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily AI Shift Digest + Health Simulator + Opt-In BYOK Captions */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Daily AI Shift Digest Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-indigo-400">Daily AI Shift Digest</span>
              <span className="font-mono text-[11px] text-slate-400">Metadata only</span>
            </div>

            <h3 className="text-lg font-bold text-white">Last 24 Hours · 3 Active Cameras</h3>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-[#0a0f1c] p-4 text-sm leading-relaxed text-slate-200">
              <p>
                <span className="font-mono font-semibold text-emerald-400 tabular-nums">3</span>{' '}
                deliveries between <span className="font-mono tabular-nums">09:10–11:40</span>;
              </p>
              <p>
                <span className="font-mono font-semibold text-amber-400 tabular-nums">1</span>{' '}
                after-hours shutter alert at{' '}
                <span className="font-mono tabular-nums">02:14</span>;
              </p>
              <p>
                <span className="font-mono font-semibold text-cyan-400 tabular-nums">0</span>{' '}
                camera dropouts.
              </p>
            </div>
          </div>

          {/* FOV Drift & Health Simulator */}
          <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Simulate Camera Health Event
              </span>
              <Activity className="h-3.5 w-3.5 text-slate-400" />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'smudge', label: 'Lens Smudge' },
                { id: 'nudged', label: 'Nudged Angle' },
                { id: 'rtsp_drop', label: 'RTSP Drop' },
              ].map((btn) => {
                const active = simulatedHealth === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() =>
                      setSimulatedHealth((prev) =>
                        prev === btn.id ? 'none' : (btn.id as HealthEventType)
                      )
                    }
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                        : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {simulatedHealth !== 'none' && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs animate-panel-in">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-semibold text-amber-300">
                    {simulatedHealth === 'rtsp_drop' ? (
                      <WifiOff className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{healthAlertDetails[simulatedHealth].title}</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss health alert"
                    onClick={() => setSimulatedHealth('none')}
                    className="text-amber-300/70 hover:text-amber-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-1.5 text-amber-100/90">
                  {healthAlertDetails[simulatedHealth].detail}
                </p>
                <div className="mt-2 font-mono text-[10px] text-amber-300">
                  {healthAlertDetails[simulatedHealth].metric} ·{' '}
                  {healthAlertDetails[simulatedHealth].severity}
                </div>
                {!fovDriftEnabled && (
                  <div className="mt-1.5 text-[10px] text-amber-200/80">
                    Enable FOV Drift Detection above to receive automated notifications.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Opt-In BYOK Scene Captions */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="text-xs font-medium text-indigo-400">Opt-In · Disabled by Default</div>
              <h3 className="mt-1 text-lg font-bold text-white">
                BYOK Scene Captions for Ambiguous Keyframes
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Bring your own vision API key only when you want natural-language summaries on
                unclear keyframes. SovereignCam never proxies or logs your prompt payload.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={byokEnabled}
              aria-label="Enable Opt-In BYOK Scene Captions"
              onClick={() => setByokEnabled((v) => !v)}
              className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${
                byokEnabled ? 'bg-indigo-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                  byokEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="byok-input"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300"
              >
                <KeyRound className="h-3.5 w-3.5 text-indigo-400" />
                <span>Your Vision API Key (local preview only)</span>
              </label>
              <div className="relative">
                <input
                  id="byok-input"
                  type={showByokKey ? 'text' : 'password'}
                  value={byokKey}
                  onChange={(e) => setByokKey(e.target.value)}
                  placeholder="sk-… or AIza… (not transmitted)"
                  className="w-full rounded-lg border border-slate-700 bg-[#0a0f1c] py-2 pr-10 pl-3 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowByokKey((v) => !v)}
                  aria-label={showByokKey ? 'Hide key' : 'Show key'}
                  className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-slate-200"
                >
                  {showByokKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Demo input — never stored or sent anywhere.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0a0f1c] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white">Zero-Data-Retention Mode</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={zeroDataRetention}
                  aria-label="Zero-Data-Retention Mode"
                  onClick={() => setZeroDataRetention((v) => !v)}
                  className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                    zeroDataRetention ? 'bg-emerald-500' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                      zeroDataRetention ? 'translate-x-4.5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                {zeroDataRetention
                  ? 'Enforces zero provider training/retention headers on every ambiguous keyframe.'
                  : 'Standard API retention applies — recommend re-enabling Zero-Data-Retention.'}
              </p>
            </div>
          </div>

          {/* Keyframe Caption Preview */}
          <div className="mt-5 rounded-xl border border-slate-800 bg-[#0a0f1c] p-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-slate-200">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span>Sample Caption Preview · Ambiguous Keyframe (02:14 Shutter)</span>
              </div>
              <span className="font-mono text-[10px] text-slate-400">
                {byokEnabled ? 'Preview Active' : 'Standby'}
              </span>
            </div>

            {byokEnabled ? (
              <div className="mt-3 space-y-2 text-xs">
                <p className="leading-relaxed text-slate-200">
                  “Single person wearing a dark jacket paused near the right shutter latch for ~9
                  seconds before walking east. No tools visible; bystander face blurred locally
                  prior to keyframe captioning.”
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-slate-400">
                  <span>faces_blurred: {dpdpFaceBlur ? 1 : 0}</span>
                  <span>·</span>
                  <span>zdr_header: {zeroDataRetention ? 'true' : 'false'}</span>
                  <span>·</span>
                  <span>key_source: {byokKey ? 'user_supplied' : 'mock_preview'}</span>
                </div>
              </div>
            ) : (
              <p className="mt-2.5 text-xs text-slate-400">
                Toggle BYOK Scene Captions on to preview how ambiguous keyframes receive metadata
                captions without persisting images on SovereignCam servers.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Natural-Language Vault Search */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-medium text-emerald-400">Zero-Blob Metadata Index</div>
            <h3 className="mt-1 text-xl font-bold text-white">Natural-Language Vault Search</h3>
            <p className="mt-1 text-xs text-slate-400">
              Query structured JSON event metadata stored inside your own vault — zero video blobs
              indexed by SovereignCam.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400 tabular-nums">
            Showing {filteredEvents.length} of {VAULT_EVENTS.length} indexed events
          </div>
        </div>

        {/* Search bar + quick filter chips */}
        <div className="mt-5 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setActiveQuickChip(null);
                setSearchQuery(e.target.value);
              }}
              placeholder='Search events (e.g., "after 10 PM", "delivery", "shutter", "Tapo")'
              className="w-full rounded-xl border border-slate-700 bg-[#0a0f1c] py-2.5 pr-10 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery('');
                  setActiveQuickChip(null);
                }}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Quick filters:</span>
            {QUICK_FILTERS.map((chip) => {
              const active = activeQuickChip === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleQuickChip(chip)}
                  className={`rounded-lg border px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results List */}
        <div className="mt-5 divide-y divide-slate-800/80 border-t border-slate-800">
          {filteredEvents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileJson className="h-8 w-8 text-slate-600" />
              <p className="mt-3 text-sm font-medium text-slate-200">
                No indexed events match “{searchQuery}”
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try one of the quick filters above or clear the search bar.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveQuickChip(null);
                }}
                className="mt-4 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
              >
                Reset Search
              </button>
            </div>
          ) : (
            filteredEvents.map((evt: VaultEvent) => {
              const expanded = expandedEventId === evt.id;
              return (
                <div key={evt.id} className="py-4">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-white tabular-nums">
                          {evt.dateLabel} · {evt.timeShort}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-300">{evt.camera}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-medium capitalize ${
                            evt.label === 'shutter' || evt.label === 'health'
                              ? 'text-amber-400'
                              : evt.label === 'delivery'
                                ? 'text-cyan-400'
                                : 'text-emerald-400'
                          }`}
                        >
                          {evt.label}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{evt.cloudProvider}</span>
                      </div>
                      <p className="text-sm text-slate-100">{evt.summary}</p>
                      <div className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {evt.sizeMb} MB · {evt.durationSec}s · {evt.facesBlurred} faces blurred ·{' '}
                        {Math.round(evt.confidence * 100)}% conf
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedEventId(expanded ? null : evt.id)}
                      className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0"
                    >
                      <FileJson className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{expanded ? 'Hide JSON' : 'Inspect JSON'}</span>
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {expanded && (
                    <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-[#050811] p-4 font-mono text-[11px] leading-relaxed text-emerald-300">
                      {JSON.stringify(
                        {
                          id: evt.id,
                          timestamp: evt.timestamp,
                          camera: evt.camera,
                          label: evt.label,
                          confidence: evt.confidence,
                          faces_redacted_local: evt.facesBlurred,
                          relay_disk_persisted_mb: 0,
                          vault_provider: evt.cloudProvider,
                          clip_path: evt.clipPath,
                          ...(evt.caption ? { opt_in_caption: evt.caption } : {}),
                        },
                        null,
                        2
                      )}
                    </pre>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
