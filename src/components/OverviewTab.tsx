import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cloud,
  Cpu,
  HardDrive,
  Lock,
  Server,
  ShieldCheck,
  Smartphone,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { CameraBrand } from '../data/sovereignData';

interface OverviewTabProps {
  onOpenPrototype: (screen?: number, brand?: CameraBrand) => void;
  onOpenAssistant: () => void;
}

type ComparisonView = 'both' | 'traditional' | 'sovereign';

const COMPARISON_ROWS: {
  dimension: string;
  traditional: string;
  sovereign: string;
}[] = [
  {
    dimension: 'Where footage lives',
    traditional: 'Centralized vendor buckets forming a single breach honeypot',
    sovereign: 'Directly inside your Google Drive, OneDrive, or AWS S3 vault',
  },
  {
    dimension: 'Server disk persistence',
    traditional: '7–90 days retained on multi-tenant vendor storage servers',
    sovereign: '0 MB persisted on SovereignCam disks (RAM pipe or local Edge)',
  },
  {
    dimension: 'Recurring pricing model',
    traditional: 'Per-camera monthly cloud subscriptions that scale steeply',
    sovereign: 'Flat bridge utility — reuse cloud storage you already own',
  },
  {
    dimension: 'OAuth & key custody',
    traditional: 'Vendor holds encryption keys and full account-level access',
    sovereign: 'Restricted drive.file scope or write-only IAM PutObject key',
  },
  {
    dimension: 'AI training & privacy exposure',
    traditional: 'Opaque server-side analytics and potential model training risk',
    sovereign: 'On-device person filter & DPDP face blur before clips leave LAN',
  },
  {
    dimension: 'Hardware flexibility',
    traditional: 'Locked into one camera brand’s proprietary app ecosystem',
    sovereign: 'Works across CP Plus, Hikvision, Dahua, Tapo C220, Qubo & Mi',
  },
];

export function OverviewTab({ onOpenPrototype, onOpenAssistant }: OverviewTabProps) {
  const [comparisonView, setComparisonView] = useState<ComparisonView>('both');

  return (
    <div className="space-y-12 pb-8 animate-panel-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-10 obsidian-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            <div className="text-xs font-medium tracking-wide text-emerald-400">
              BYOC CCTV Architecture · Zero-Custody Bridge · SovereignCAM.com
            </div>

            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl sm:leading-[1.1]">
              Zero-Custody CCTV Privacy Bridge to Your Own Cloud.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              Route motion-triggered footage from existing cameras — CP Plus, Hikvision, Dahua,
              Tapo C220, Qubo, and Mi — directly into user-owned{' '}
              <span className="font-medium text-white">Google Drive</span>{' '}
              <span className="font-mono text-sm text-cyan-300">(drive.file scope)</span>,{' '}
              <span className="font-medium text-white">OneDrive</span>, or{' '}
              <span className="font-medium text-white">AWS S3</span> with{' '}
              <span className="font-mono font-semibold text-emerald-400 tabular-nums">0 MB</span>{' '}
              disk persistence on SovereignCam servers.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenPrototype(0)}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Smartphone className="h-4 w-4" />
                <span>Launch 4-Screen Prototype</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Open AI Setup Assistant</span>
              </button>
            </div>
          </div>

          {/* Right-column live zero-custody routing diagram */}
          <div className="flex items-center lg:col-span-5">
            <div className="w-full rounded-xl border border-slate-800 bg-[#0a0f1c]/90 p-5">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                <span className="font-medium text-slate-200">Zero-Custody Data Path</span>
                <span className="font-mono text-emerald-400 tabular-nums">0 MB on disk</span>
              </div>

              <svg
                viewBox="0 0 380 236"
                className="h-auto w-full"
                role="img"
                aria-label="Diagram showing cameras streaming through SovereignCam stateless RAM relay or local Edge Worker directly into user-owned cloud storage with zero disk persistence"
              >
                <defs>
                  <linearGradient id="sc-line-em" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.95" />
                  </linearGradient>
                  <marker
                    id="sc-arrow"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Node 1: Legacy DVR/NVR */}
                <rect x="8" y="18" width="106" height="74" rx="10" fill="#0f172a" stroke="#334155" />
                <text x="61" y="42" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">
                  DVR / NVR
                </text>
                <text x="61" y="59" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  CP Plus · Hikvision
                </text>
                <text x="61" y="73" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  Dahua (FTP PASV)
                </text>

                {/* Node 2: Wi-Fi Cams */}
                <rect x="8" y="138" width="106" height="74" rx="10" fill="#0f172a" stroke="#334155" />
                <text x="61" y="162" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">
                  Wi-Fi Cameras
                </text>
                <text x="61" y="179" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  Tapo C220 · Qubo
                </text>
                <text x="61" y="193" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  Mi (ONVIF / RTSP)
                </text>

                {/* Middle Path A: RAM Relay */}
                <rect x="140" y="18" width="110" height="74" rx="10" fill="#0c1a24" stroke="#0891b2" strokeOpacity="0.7" />
                <text x="195" y="40" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">
                  Path A · RAM Relay
                </text>
                <text x="195" y="57" textAnchor="middle" fill="#cbd5e1" fontSize="9">
                  FTP → OAuth Pipe
                </text>
                <text x="195" y="74" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  0 MB persisted
                </text>

                {/* Middle Path B: Edge Worker */}
                <rect x="140" y="138" width="110" height="74" rx="10" fill="#13192f" stroke="#6366f1" strokeOpacity="0.75" />
                <text x="195" y="160" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">
                  Path B · Edge Worker
                </text>
                <text x="195" y="177" textAnchor="middle" fill="#cbd5e1" fontSize="9">
                  Android / Local PC
                </text>
                <text x="195" y="194" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  Face blur local
                </text>

                {/* Right: User-Owned Cloud */}
                <rect x="274" y="56" width="98" height="118" rx="12" fill="#08231b" stroke="#10b981" strokeOpacity="0.85" />
                <text x="323" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">
                  Your Cloud
                </text>
                <text x="323" y="109" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">
                  Google Drive
                </text>
                <text x="323" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">
                  OneDrive
                </text>
                <text x="323" y="139" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">
                  AWS S3
                </text>
                <text x="323" y="160" textAnchor="middle" fill="#34d399" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  drive.file only
                </text>

                {/* Connectors */}
                <line x1="114" y1="55" x2="138" y2="55" stroke="url(#sc-line-em)" strokeWidth="1.8" markerEnd="url(#sc-arrow)" />
                <line x1="114" y1="175" x2="138" y2="175" stroke="url(#sc-line-em)" strokeWidth="1.8" markerEnd="url(#sc-arrow)" />
                <path d="M 250 55 C 263 55, 260 95, 272 95" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#sc-arrow)" />
                <path d="M 250 175 C 263 175, 260 135, 272 135" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#sc-arrow)" />
              </svg>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3 text-[11px] text-slate-400">
                <span>Metadata-only WhatsApp / Telegram alerts</span>
                <span className="text-emerald-400">No vendor video custody</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section aria-label="Key architecture metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            value: '0 MB',
            label: 'Stored on Our Servers',
            detail: 'Clips stream strictly through RAM or stay inside your LAN before upload.',
            accent: 'text-emerald-400',
          },
          {
            value: '~90%',
            label: 'Storage Saved (Edge AI)',
            detail: 'On-device person and vehicle gating eliminates empty shadow/wind clips.',
            accent: 'text-cyan-400',
          },
          {
            value: '2-Stream',
            label: 'Cap Aware (Tapo C220)',
            detail: 'Inline hardware warnings prevent RTSP starvation alongside local SD.',
            accent: 'text-amber-400',
          },
          {
            value: 'May 2027',
            label: 'DPDP Act Ready',
            detail: 'Pre-upload bystander face redaction aligns with upcoming Indian rules.',
            accent: 'text-indigo-400',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-slate-700"
          >
            <div className={`font-mono text-2xl font-semibold tracking-tight tabular-nums ${kpi.accent}`}>
              {kpi.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-white">{kpi.label}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{kpi.detail}</p>
          </div>
        ))}
      </section>

      {/* Interactive Architecture Comparison */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-medium text-cyan-400">Architecture Comparison</div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Traditional Vendor Cloud vs. SovereignCam Zero-Custody
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Compare how centralized CCTV cloud storage concentrates liability against a stateless,
              owner-held cloud bridge.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter architecture comparison"
            className="inline-flex rounded-lg border border-slate-800 bg-[#0a0f1c] p-1 shrink-0 self-start md:self-auto"
          >
            {[
              { id: 'both', label: 'Compare Both' },
              { id: 'traditional', label: 'Vendor Cloud' },
              { id: 'sovereign', label: 'SovereignCam' },
            ].map((item) => {
              const active = comparisonView === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setComparisonView(item.id as ComparisonView)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Table / Grid */}
        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[600px] divide-y divide-slate-800/80">
            <div
              className={`grid gap-4 pb-3 text-xs font-semibold ${
                comparisonView === 'both' ? 'grid-cols-12' : 'grid-cols-10'
              }`}
            >
              <div className="col-span-3 text-slate-400">Dimension</div>
              {comparisonView !== 'sovereign' && (
                <div
                  className={`flex items-center gap-2 text-rose-400 ${
                    comparisonView === 'both' ? 'col-span-4' : 'col-span-7'
                  }`}
                >
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>Traditional Vendor Cloud</span>
                </div>
              )}
              {comparisonView !== 'traditional' && (
                <div
                  className={`flex items-center gap-2 text-emerald-400 ${
                    comparisonView === 'both' ? 'col-span-5' : 'col-span-7'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>SovereignCam Zero-Custody</span>
                </div>
              )}
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className={`grid items-start gap-4 py-4 text-sm transition-colors hover:bg-slate-800/25 ${
                  comparisonView === 'both' ? 'grid-cols-12' : 'grid-cols-10'
                }`}
              >
                <div className="col-span-3 font-medium text-slate-200">{row.dimension}</div>
                {comparisonView !== 'sovereign' && (
                  <div
                    className={`leading-relaxed text-slate-400 ${
                      comparisonView === 'both' ? 'col-span-4' : 'col-span-7'
                    }`}
                  >
                    {row.traditional}
                  </div>
                )}
                {comparisonView !== 'traditional' && (
                  <div
                    className={`leading-relaxed text-slate-100 ${
                      comparisonView === 'both' ? 'col-span-5' : 'col-span-7'
                    }`}
                  >
                    {row.sovereign}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Ingestion Paths */}
      <section className="space-y-5">
        <div>
          <div className="text-xs font-medium text-indigo-400">Two Hardware-Aware Ingestion Paths</div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Keep Every Existing Camera. Replace Only the Cloud Custody.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Path A */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-cyan-400">Path A · Legacy DVRs & NVRs</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Server className="h-4.5 w-4.5" />
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                Stateless Virtual FTP-to-OAuth RAM Relay
              </h3>

              <p className="text-sm leading-relaxed text-slate-300">
                Built for wired commercial DVRs and NVRs already deployed across shops, offices,
                and apartment lobbies. Configure the built-in FTP Alarm Upload once — incoming
                packets pipe straight from volatile RAM to your cloud OAuth endpoint and vanish.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Zero extra hardware needed — no Raspberry Pi or mini PC at the DVR rack.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Per-camera scoped credentials with Passive TLS and 0 MB temp files.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Supports Google Drive (`drive.file`), OneDrive, and AWS S3 PutObject.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-medium text-slate-200">Compatible:</span>
                <span>CP Plus</span>
                <span aria-hidden="true">·</span>
                <span>Hikvision</span>
                <span aria-hidden="true">·</span>
                <span>Dahua</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenPrototype(2, 'CP Plus')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20 whitespace-nowrap shrink-0"
              >
                <span>Copy FTP Setup</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>

          {/* Path B */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-indigo-400">Path B · Consumer Wi-Fi Cameras</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                  <Cpu className="h-4.5 w-4.5" />
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                Spare-Device Edge Worker (ONVIF / RTSP)
              </h3>

              <p className="text-sm leading-relaxed text-slate-300">
                For smart Wi-Fi cameras without native FTP upload. Repurpose an existing spare
                Android phone or local PC on the same LAN to run person filtering, DPDP face blur,
                and encrypted offline ring buffering before uploading to your own cloud.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Camera className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Tapo C220 2-stream cap aware — automatically recommends `/stream2`.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>On-device LiteRT / ONNX filtering drops false alerts before bandwidth use.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Queues clips in local encrypted buffer during broadband outages.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-medium text-slate-200">Compatible:</span>
                <span>Tapo C220</span>
                <span aria-hidden="true">·</span>
                <span>Qubo</span>
                <span aria-hidden="true">·</span>
                <span>Mi</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenPrototype(2, 'Tapo C220')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/20 whitespace-nowrap shrink-0"
              >
                <span>Copy RTSP Setup</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
