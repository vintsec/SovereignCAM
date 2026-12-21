import {
  ArrowUpRight,
  Bot,
  Camera,
  Cloud,
  RotateCcw,
  Send,
  Smartphone,
  User,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AssistantMessage,
  CAMERA_BRANDS,
  CameraBrand,
  CLOUD_PROVIDERS,
  CloudProvider,
  generateLocalAssistantReply,
  PRESET_PROMPTS,
} from '../data/sovereignData';
import { CopyButton } from './CopyButton';

interface SetupAssistantProps {
  mode: 'page' | 'drawer';
  selectedBrand: CameraBrand;
  setSelectedBrand: (brand: CameraBrand) => void;
  selectedCloud: CloudProvider;
  setSelectedCloud: (cloud: CloudProvider) => void;
  messages: AssistantMessage[];
  onSendMessage: (text: string, brandOverride?: CameraBrand, cloudOverride?: CloudProvider) => void;
  onResetChat: () => void;
  onJumpToScreen3: (brand?: CameraBrand, cloud?: CloudProvider) => void;
}

export function SetupAssistant({
  mode,
  selectedBrand,
  setSelectedBrand,
  selectedCloud,
  setSelectedCloud,
  messages,
  onSendMessage,
  onResetChat,
  onJumpToScreen3,
}: SetupAssistantProps) {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const isDrawer = mode === 'drawer';

  return (
    <div
      className={
        isDrawer
          ? 'flex h-full flex-col'
          : 'grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 animate-panel-in'
      }
    >
      {/* Controls & Presets Panel */}
      <div
        className={
          isDrawer
            ? 'shrink-0 space-y-3 border-b border-slate-800 bg-[#0a0f1c] px-4 py-3'
            : 'space-y-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-4 lg:self-start'
        }
      >
        {!isDrawer && (
          <div>
            <div className="text-xs font-medium text-cyan-400">Guided Configuration Helper</div>
            <h2 className="mt-1 text-xl font-bold text-white">AI Setup Assistant</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Pick your camera brand and target cloud, or ask any setup question. Responses return
              exact FTP, RTSP, and OAuth parameters plus one-click jumps to Prototype Screen 3.
            </p>
          </div>
        )}

        {/* Quick Selectors */}
        <div className={isDrawer ? 'grid grid-cols-2 gap-2.5' : 'space-y-4'}>
          <div>
            <label
              htmlFor={`assistant-brand-${mode}`}
              className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-300"
            >
              <Camera className="h-3.5 w-3.5 text-cyan-400" />
              <span>Camera Brand</span>
            </label>
            <select
              id={`assistant-brand-${mode}`}
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value as CameraBrand)}
              className="w-full rounded-lg border border-slate-700 bg-[#050811] px-2.5 py-2 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {CAMERA_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`assistant-cloud-${mode}`}
              className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-300"
            >
              <Cloud className="h-3.5 w-3.5 text-emerald-400" />
              <span>Target Cloud</span>
            </label>
            <select
              id={`assistant-cloud-${mode}`}
              value={selectedCloud}
              onChange={(e) => setSelectedCloud(e.target.value as CloudProvider)}
              className="w-full rounded-lg border border-slate-700 bg-[#050811] px-2.5 py-2 text-xs text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              {CLOUD_PROVIDERS.map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preset Prompt Chips */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400">Quick Setup Prompts</span>
            {messages.length > 1 && (
              <button
                type="button"
                onClick={onResetChat}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
          <div className={isDrawer ? 'flex flex-wrap gap-1.5' : 'flex flex-col gap-2'}>
            {PRESET_PROMPTS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedBrand(preset.brand);
                  setSelectedCloud(preset.cloud);
                  onSendMessage(preset.label, preset.brand, preset.cloud);
                }}
                className={`inline-flex items-center justify-between gap-2 rounded-lg border border-slate-700/90 bg-slate-800/70 text-left text-xs text-slate-200 transition-colors hover:border-cyan-500/50 hover:bg-slate-800 hover:text-white ${
                  isDrawer ? 'px-2.5 py-1.5 text-[11px]' : 'w-full px-3 py-2.5'
                }`}
              >
                <span className={isDrawer ? 'truncate max-w-[290px]' : ''}>{preset.label}</span>
                {!isDrawer && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-cyan-400" />}
              </button>
            ))}
          </div>
        </div>

        {!isDrawer && (
          <div className="border-t border-slate-800 pt-4 space-y-3">
            <button
              type="button"
              onClick={() => onJumpToScreen3(selectedBrand, selectedCloud)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <Smartphone className="h-4 w-4" />
              <span>Jump to Screen 3 ({selectedBrand})</span>
            </button>
            <p className="text-[11px] leading-relaxed text-slate-500">
              Runs deterministic local matching in this preview. Ready to plug into{' '}
              <span className="font-mono text-slate-400">@google/genai</span> (
              <span className="font-mono text-slate-400">gemini-2.5-flash</span>) via a server
              route.
            </p>
          </div>
        )}
      </div>

      {/* Chat Transcript & Input */}
      <div
        className={
          isDrawer
            ? 'flex min-h-0 flex-1 flex-col'
            : 'flex h-[680px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 lg:col-span-8'
        }
      >
        {!isDrawer && (
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">SovereignCam Setup Guide</div>
                <div className="font-mono text-[11px] text-slate-400">
                  {selectedBrand} → {selectedCloud}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onJumpToScreen3(selectedBrand, selectedCloud)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 whitespace-nowrap shrink-0"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Jump to Screen 3</span>
            </button>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-indigo-500/20 text-indigo-300'
                    : 'bg-emerald-500/15 text-emerald-400'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="h-3.5 w-3.5" />
                ) : (
                  <Bot className="h-3.5 w-3.5" />
                )}
              </div>

              <div
                className={`min-w-0 max-w-[90%] rounded-xl border p-3.5 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-50'
                    : 'border-slate-800 bg-[#0a0f1c] text-slate-200'
                }`}
              >
                {msg.title && (
                  <div className="mb-1.5 text-sm font-semibold text-white">{msg.title}</div>
                )}

                <p className="text-slate-300">{msg.content}</p>

                {msg.steps && msg.steps.length > 0 && (
                  <ol className="mt-3 space-y-1.5 pl-4 text-slate-200 list-decimal">
                    {msg.steps.map((step, i) => (
                      <li key={i} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                )}

                {msg.snippet && (
                  <div className="mt-3 overflow-hidden rounded-lg border border-slate-800 bg-[#050811]">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-3 py-1.5">
                      <span className="truncate font-mono text-[10px] text-cyan-300">
                        {msg.snippetLabel ?? 'Configuration Snippet'}
                      </span>
                      <CopyButton value={msg.snippet} label="Copy snippet" />
                    </div>
                    <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
                      {msg.snippet}
                    </pre>
                  </div>
                )}

                {msg.showJumpToScreen3 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToScreen3(
                          msg.suggestedBrand ?? selectedBrand,
                          msg.suggestedCloud ?? selectedCloud
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>
                        Jump to Screen 3 ({msg.suggestedBrand ?? selectedBrand})
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="shrink-0 border-t border-slate-800 bg-[#070b14] p-3 sm:px-4"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${selectedBrand} → ${selectedCloud} setup, FTP, RTSP, DPDP blur…`}
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#0a0f1c] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function createInitialAssistantMessage(
  brand: CameraBrand,
  cloud: CloudProvider
): AssistantMessage {
  return generateLocalAssistantReply(
    `Generate setup config for ${brand} to ${cloud}`,
    brand,
    cloud
  );
}
