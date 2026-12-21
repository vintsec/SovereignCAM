import {
  AlertTriangle,
  BatteryCharging,
  Bell,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  ExternalLink,
  FolderLock,
  Lock,
  MessageSquare,
  Radar,
  RefreshCw,
  Shield,
  Signal,
  Wifi,
} from 'lucide-react';
import { useState } from 'react';
import {
  CAMERA_BRANDS,
  CAMERA_SPECS,
  CameraBrand,
  CLOUD_PROVIDERS,
  CLOUD_SPECS,
  CloudProvider,
  DISCOVERED_CAMERAS,
} from '../data/sovereignData';
import { CopyButton } from './CopyButton';

interface PrototypeTabProps {
  activeScreen: number;
  setActiveScreen: (screen: number) => void;
  selectedBrand: CameraBrand;
  setSelectedBrand: (brand: CameraBrand) => void;
  selectedCloud: CloudProvider;
  setSelectedCloud: (cloud: CloudProvider) => void;
  onOpenAssistant: () => void;
}

const SCREEN_META = [
  {
    index: 0,
    short: 'Cloud Vault',
    title: 'Cloud Vault Onboarding',
    subtitle: 'Connect your own Google Drive, OneDrive, or AWS S3 with scoped least-privilege access.',
  },
  {
    index: 1,
    short: 'Discovery',
    title: 'Camera Discovery (Local LAN)',
    subtitle: 'Probe local ONVIF and RTSP endpoints and surface hardware limits before pairing.',
  },
  {
    index: 2,
    short: 'FTP / RTSP',
    title: 'Copy-Paste DVR FTP / RTSP Setup',
    subtitle: 'One-tap copy credentials tailored to CP Plus, Hikvision, Dahua, Tapo C220, Qubo, or Mi.',
  },
  {
    index: 3,
    short: 'Telemetry',
    title: 'Live Zero-Custody Telemetry & Alerts',
    subtitle: 'Confirm 0 MB server persistence, adjust privacy toggles, and test metadata-only alerts.',
  },
];

interface SimulatedAlert {
  id: string;
  camera: string;
  timestamp: string;
  label: string;
  facesBlurred: number;
  clipLink: string;
  cloud: CloudProvider;
}

export function PrototypeTab({
  activeScreen,
  setActiveScreen,
  selectedBrand,
  setSelectedBrand,
  selectedCloud,
  setSelectedCloud,
  onOpenAssistant,
}: PrototypeTabProps) {
  // Screen 1 state
  const [oauthConnected, setOauthConnected] = useState(true);
  const [retentionDays, setRetentionDays] = useState<7 | 15 | 30>(15);

  // Screen 2 state
  const [isScanning, setIsScanning] = useState(false);
  const [scanCompleted, setScanCompleted] = useState(true);
  const [pairedIds, setPairedIds] = useState<string[]>(['cam-cp-02', 'cam-hik-03']);

  // Screen 4 state
  const [dpdpBlur, setDpdpBlur] = useState(true);
  const [personOnly, setPersonOnly] = useState(true);
  const [fovDriftAlert, setFovDriftAlert] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [lastSyncText, setLastSyncText] = useState('Just now');
  const [simulatedAlert, setSimulatedAlert] = useState<SimulatedAlert | null>(null);

  const cloudSpec = CLOUD_SPECS[selectedCloud];
  const cameraSpec = CAMERA_SPECS[selectedBrand];

  const handleRunScan = () => {
    setIsScanning(true);
    setScanCompleted(false);
    window.setTimeout(() => {
      setIsScanning(false);
      setScanCompleted(true);
    }, 950);
  };

  const togglePairCamera = (id: string) => {
    setPairedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSimulateAlert = () => {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const stampFile = formatted.replace(/:/g, '');
    const providerSlug =
      selectedCloud === 'Google Drive'
        ? `drive.google.com/file/d/sc_${stampFile}`
        : selectedCloud === 'OneDrive'
          ? `1drv.ms/v/s/sc_${stampFile}`
          : `s3.ap-south-1.amazonaws.com/my-cctv-vault/clips/${stampFile}.mp4`;

    setLastSyncText('Just now');
    setSimulatedAlert({
      id: `alert-${Date.now()}`,
      camera: `${selectedBrand} — Shop Entrance`,
      timestamp: `Today · ${formatted} IST`,
      label: personOnly ? 'Person Detected (High Confidence)' : 'Motion Event',
      facesBlurred: dpdpBlur ? 2 : 0,
      clipLink: `https://${providerSlug}`,
      cloud: selectedCloud,
    });
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 pb-8 lg:grid-cols-12 animate-panel-in">
      {/* Left Column: Contextual Guide & Screen Switcher */}
      <aside className="space-y-6 lg:col-span-5">
        <div className="space-y-2">
          <div className="text-xs font-medium text-emerald-400">Interactive Mobile Prototype</div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            4-Screen Onboarding & Zero-Custody Companion
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Step through how a shop owner or homeowner pairs existing cameras into their own cloud
            vault in under five minutes — zero vendor custody, zero complex router port forwarding.
          </p>
        </div>

        {/* Vertical Screen Selector */}
        <div className="divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/70">
          {SCREEN_META.map((screen) => {
            const active = activeScreen === screen.index;
            return (
              <button
                key={screen.index}
                type="button"
                onClick={() => setActiveScreen(screen.index)}
                className={`flex w-full items-start gap-4 p-4 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500 ${
                  active ? 'bg-emerald-500/10' : 'hover:bg-slate-800/40'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-nums ${
                    active
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-800 text-slate-300'
                  }`}
                >
                  {screen.index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-sm font-semibold ${
                      active ? 'text-emerald-300' : 'text-slate-100'
                    }`}
                  >
                    {screen.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{screen.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Session Summary */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs">
          <div className="mb-3 font-semibold text-slate-200">Active Prototype State</div>
          <div className="space-y-2 text-slate-400">
            <div className="flex items-center justify-between gap-2">
              <span>Target Cloud</span>
              <span className="font-medium text-white">{selectedCloud}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>OAuth / IAM Scope</span>
              <span className="font-mono text-cyan-300">{cloudSpec.scope}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Selected Camera</span>
              <span className="font-medium text-white">{selectedBrand}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Auto-Delete Retention</span>
              <span className="font-mono text-emerald-400 tabular-nums">{retentionDays} days</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={onOpenAssistant}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300 transition-colors hover:bg-indigo-500/20"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Ask AI Setup Assistant</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Right Column: Centered Realistic Smartphone Frame */}
      <div className="flex flex-col items-center lg:col-span-7">
        <div className="w-full max-w-[390px] rounded-[2.75rem] border-[6px] border-slate-800 bg-[#050811] p-2 shadow-2xl shadow-black/60">
          <div className="flex h-[700px] flex-col overflow-hidden rounded-[2.2rem] border border-slate-800/80 bg-[#0a0f1c]">
            {/* Status Bar & Dynamic Island Notch */}
            <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-medium text-slate-200">
              <span className="font-mono tabular-nums">09:41</span>
              <div
                aria-hidden="true"
                className="h-5 w-24 rounded-full bg-black ring-1 ring-slate-800"
              />
              <div className="flex items-center gap-1.5 text-slate-300">
                <Signal className="h-3.5 w-3.5" />
                <Wifi className="h-3.5 w-3.5" />
                <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
              </div>
            </div>

            {/* App Header Inside Phone */}
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400">
                  <Shield className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm font-semibold text-white">SovereignCam</span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 tabular-nums">
                Step {activeScreen + 1} / 4
              </span>
            </div>

            {/* Scrollable Screen Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {/* SCREEN 1: Cloud Vault Onboarding */}
              {activeScreen === 0 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Cloud Vault Onboarding</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Pick where motion clips land. SovereignCam never stores footage on its own
                      disks.
                    </p>
                  </div>

                  {/* Cloud Selector */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold text-slate-300">
                      1. Choose Cloud Destination
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {CLOUD_PROVIDERS.map((provider) => {
                        const active = selectedCloud === provider;
                        const spec = CLOUD_SPECS[provider];
                        return (
                          <button
                            key={provider}
                            type="button"
                            onClick={() => setSelectedCloud(provider)}
                            className={`flex items-center justify-between rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? 'border-emerald-500/70 bg-emerald-500/10'
                                : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Cloud
                                className={`h-4 w-4 ${
                                  active ? 'text-emerald-400' : 'text-slate-400'
                                }`}
                              />
                              <div>
                                <div className="text-xs font-semibold text-white">{provider}</div>
                                <div className="font-mono text-[10px] text-slate-400">
                                  {spec.scope}
                                </div>
                              </div>
                            </div>
                            <div
                              className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                                active ? 'border-emerald-400' : 'border-slate-600'
                              }`}
                            >
                              {active && <span className="h-2 w-2 rounded-full bg-emerald-400" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Simulated OAuth Connection Toggle */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <FolderLock className="h-4 w-4 text-cyan-400" />
                        <span className="text-xs font-semibold text-white">
                          {oauthConnected ? 'Vault Connected' : 'Connect OAuth Vault'}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={oauthConnected}
                        onClick={() => setOauthConnected((v) => !v)}
                        className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                          oauthConnected ? 'bg-emerald-500' : 'bg-slate-700'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 rounded-full bg-white transition-transform ${
                            oauthConnected ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="space-y-1.5 text-[11px] leading-relaxed text-slate-300">
                      <div>
                        Scope:{' '}
                        <span className="font-mono text-emerald-400">{cloudSpec.scope}</span>
                      </div>
                      <p className="text-slate-400">{cloudSpec.scopeDescription}</p>
                    </div>

                    {oauthConnected && (
                      <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-[11px] text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate font-mono">
                          Created {cloudSpec.vaultTarget}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Retention Selector */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-semibold text-slate-300">
                      2. Auto-Delete Retention Policy
                    </div>
                    <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
                      {([7, 15, 30] as const).map((days) => {
                        const active = retentionDays === days;
                        return (
                          <button
                            key={days}
                            type="button"
                            onClick={() => setRetentionDays(days)}
                            className={`rounded-lg py-2 text-xs font-semibold tabular-nums transition-colors ${
                              active
                                ? 'bg-emerald-500 text-slate-950'
                                : 'text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            {days} days
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Expired clips are deleted strictly inside your {selectedCloud} vault.
                    </p>
                  </div>
                </div>
              )}

              {/* SCREEN 2: Camera Discovery (Local LAN) */}
              {activeScreen === 1 && (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white">Camera Discovery</h3>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Local LAN subnet 192.168.1.0/24
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRunScan}
                      disabled={isScanning}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 text-[11px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/25 disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${isScanning ? 'animate-spin' : ''}`} />
                      <span>{isScanning ? 'Scanning…' : 'Scan LAN'}</span>
                    </button>
                  </div>

                  {/* Hardware Caveat Banner for Tapo C220 */}
                  <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-amber-200">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div>
                        <div className="font-semibold text-amber-300">
                          Tapo C220 Hardware Caveat
                        </div>
                        <p className="mt-0.5 text-amber-100/90">
                          Max 2 concurrent streams — disable Tapo Care cloud recording when pairing
                          local SD + RTSP.
                        </p>
                      </div>
                    </div>
                  </div>

                  {isScanning ? (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/60 py-10 text-center">
                      <Radar className="h-8 w-8 text-cyan-400 animate-spin" />
                      <div className="mt-3 text-xs font-semibold text-white">
                        Probing ONVIF & RTSP ports…
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-slate-400">
                        554 · 2020 · 2121 · 8899
                      </div>
                    </div>
                  ) : (
                    scanCompleted && (
                      <div className="space-y-2.5">
                        {DISCOVERED_CAMERAS.map((cam) => {
                          const isPaired = pairedIds.includes(cam.id);
                          return (
                            <div
                              key={cam.id}
                              className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-cyan-300">
                                    <Camera className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="truncate text-xs font-semibold text-white">
                                      {cam.name}
                                    </div>
                                    <div className="font-mono text-[10px] text-slate-400 tabular-nums">
                                      {cam.ip} · {cam.protocol}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2">
                                <span
                                  className={`text-[10px] font-medium ${
                                    cam.caveat ? 'text-amber-300' : 'text-slate-400'
                                  }`}
                                >
                                  {cam.streamsActive}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedBrand(cam.brand);
                                      setActiveScreen(2);
                                    }}
                                    className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-200 hover:bg-slate-700"
                                  >
                                    Config
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => togglePairCamera(cam.id)}
                                    className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                                      isPaired
                                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                        : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                                    }`}
                                  >
                                    {isPaired ? 'Paired' : 'Pair'}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )
                  )}
                </div>
              )}

              {/* SCREEN 3: Copy-Paste DVR FTP / RTSP Setup */}
              {activeScreen === 2 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Copy-Paste Setup</h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Paste directly into your camera UI. Target: {selectedCloud}.
                    </p>
                  </div>

                  {/* Brand Selector Pills (Interactive Filter Control) */}
                  <div className="flex flex-wrap gap-1.5">
                    {CAMERA_BRANDS.map((brand) => {
                      const active = selectedBrand === brand;
                      return (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => setSelectedBrand(brand)}
                          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {brand}
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-[11px] text-slate-400">
                    Path:{' '}
                    <span className="font-semibold text-cyan-300">
                      {cameraSpec.ingestionPath}
                    </span>{' '}
                    · {cameraSpec.category}
                  </div>

                  {cameraSpec.caveat && (
                    <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                      {cameraSpec.caveat}
                    </div>
                  )}

                  {/* Copy Fields */}
                  <div className="space-y-2.5">
                    {[
                      { label: 'FTP Host', value: cameraSpec.ftpHost },
                      { label: 'Port', value: String(cameraSpec.defaultPort) },
                      { label: 'Username', value: cameraSpec.ftpUser },
                      { label: 'Password', value: cameraSpec.ftpPass },
                    ].map((field) => (
                      <div
                        key={field.label}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-medium text-slate-400">
                            {field.label}
                          </div>
                          <div className="truncate font-mono text-xs text-slate-100 tabular-nums">
                            {field.value}
                          </div>
                        </div>
                        <CopyButton value={field.value} label="Copy" />
                      </div>
                    ))}

                    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-medium text-slate-400">
                          RTSP Stream URL
                        </span>
                        <CopyButton value={cameraSpec.rtspTemplate} label="Copy URL" />
                      </div>
                      <code className="block break-all rounded-lg bg-[#050811] p-2 font-mono text-[10px] leading-relaxed text-cyan-300">
                        {cameraSpec.rtspTemplate}
                      </code>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN 4: Live Zero-Custody Telemetry & Alerts */}
              {activeScreen === 3 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white">Zero-Custody Telemetry</h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Real-time relay posture & metadata alert preview.
                    </p>
                  </div>

                  {/* Status Readouts */}
                  <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">RAM Relay</span>
                      <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                        0 MB Persisted
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                      <span className="text-slate-400">Offline Buffer</span>
                      <span className="font-mono text-cyan-300">Ready</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                      <span className="text-slate-400">Last Sync</span>
                      <span className="font-mono text-slate-200">{lastSyncText}</span>
                    </div>
                  </div>

                  {/* Toggle Controls */}
                  <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-900/75 px-3">
                    {[
                      {
                        label: 'DPDP Face Blur',
                        hint: 'Pre-upload bystander redaction',
                        checked: dpdpBlur,
                        onToggle: () => setDpdpBlur((v) => !v),
                      },
                      {
                        label: 'Person-Only Filter',
                        hint: 'Ignore insects, leaves & glare',
                        checked: personOnly,
                        onToggle: () => setPersonOnly((v) => !v),
                      },
                      {
                        label: 'FOV Drift Alert',
                        hint: 'Warn on camera bump or smudge',
                        checked: fovDriftAlert,
                        onToggle: () => setFovDriftAlert((v) => !v),
                      },
                      {
                        label: 'WhatsApp / Telegram Event Alerts',
                        hint: 'Metadata only — zero video sent',
                        checked: whatsappAlerts,
                        onToggle: () => setWhatsappAlerts((v) => !v),
                      },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-2 py-2.5">
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-slate-100">{row.label}</div>
                          <div className="text-[10px] text-slate-400">{row.hint}</div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={row.checked}
                          aria-label={row.label}
                          onClick={row.onToggle}
                          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                            row.checked ? 'bg-emerald-500' : 'bg-slate-700'
                          }`}
                        >
                          <span
                            className={`block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                              row.checked ? 'translate-x-4.5' : 'translate-x-0.5'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Simulate Motion Alert Button */}
                  <button
                    type="button"
                    onClick={handleSimulateAlert}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <Bell className="h-4 w-4" />
                    <span>Simulate Motion Alert</span>
                  </button>

                  {/* WhatsApp Notification Preview Card */}
                  {simulatedAlert && (
                    <div className="rounded-xl border border-emerald-500/40 bg-[#0b231d] p-3 text-xs animate-panel-in">
                      <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                        <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>WhatsApp Preview</span>
                        </div>
                        <span className="font-mono text-[10px] text-emerald-200/70">
                          Metadata only
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-1 text-[11px] text-slate-100">
                        <div className="font-semibold text-white">{simulatedAlert.camera}</div>
                        <div className="font-mono text-[10px] text-slate-300 tabular-nums">
                          {simulatedAlert.timestamp}
                        </div>
                        <div>
                          Label:{' '}
                          <span className="font-medium text-emerald-300">
                            {simulatedAlert.label}
                          </span>
                        </div>
                        <div className="text-slate-300">
                          Faces redacted:{' '}
                          <span className="font-mono tabular-nums">
                            {simulatedAlert.facesBlurred}
                          </span>{' '}
                          · Server disk: <span className="font-mono">0 MB</span>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg bg-[#051410] px-2.5 py-2 font-mono text-[10px] text-cyan-300">
                        <span className="truncate">{simulatedAlert.clipLink}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-emerald-400" />
                      </div>

                      {!whatsappAlerts && (
                        <div className="mt-2 text-[10px] text-amber-300">
                          Note: WhatsApp/Telegram alerts toggle is currently paused.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Stepper Navigation */}
            <div className="border-t border-slate-800 bg-[#070b14] px-3 py-2.5">
              <div className="grid grid-cols-4 gap-1">
                {SCREEN_META.map((item) => {
                  const active = activeScreen === item.index;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      onClick={() => setActiveScreen(item.index)}
                      className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-medium transition-colors ${
                        active
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-300'
                      }`}
                    >
                      <span className="font-mono text-[10px] tabular-nums">{item.index + 1}</span>
                      <span className="truncate">{item.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between px-1">
                <button
                  type="button"
                  disabled={activeScreen === 0}
                  onClick={() => setActiveScreen(Math.max(0, activeScreen - 1))}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-white disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                  <Lock className="h-3 w-3 text-emerald-500/80" />
                  <span>Zero-Custody Flow</span>
                </div>
                <button
                  type="button"
                  disabled={activeScreen === 3}
                  onClick={() => setActiveScreen(Math.min(3, activeScreen + 1))}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 disabled:opacity-35"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
