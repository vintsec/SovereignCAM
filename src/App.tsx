import { Bot, Camera, MessageSquareText, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { EdgeAiTab } from './components/EdgeAiTab';
import { OverviewTab } from './components/OverviewTab';
import { PrototypeTab } from './components/PrototypeTab';
import {
  createInitialAssistantMessage,
  SetupAssistant,
} from './components/SetupAssistant';
import {
  AppTab,
  AssistantMessage,
  CameraBrand,
  CloudProvider,
  generateLocalAssistantReply,
} from './data/sovereignData';

const NAV_TABS: { id: AppTab; label: string }[] = [
  { id: 'overview', label: 'Overview & Architecture' },
  { id: 'prototype', label: '4-Screen App Prototype' },
  { id: 'edge-ai', label: 'Edge AI & Telemetry' },
  { id: 'assistant', label: 'AI Setup Assistant' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [prototypeScreen, setPrototypeScreen] = useState<number>(0);
  const [selectedBrand, setSelectedBrand] = useState<CameraBrand>('CP Plus');
  const [selectedCloud, setSelectedCloud] = useState<CloudProvider>('Google Drive');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    createInitialAssistantMessage('CP Plus', 'Google Drive'),
  ]);

  const handleOpenPrototype = (screen = 0, brand?: CameraBrand) => {
    if (brand) {
      setSelectedBrand(brand);
    }
    setPrototypeScreen(screen);
    setActiveTab('prototype');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToScreen3 = (brand?: CameraBrand, cloud?: CloudProvider) => {
    if (brand) setSelectedBrand(brand);
    if (cloud) setSelectedCloud(cloud);
    setPrototypeScreen(2);
    setDrawerOpen(false);
    setActiveTab('prototype');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = (
    text: string,
    brandOverride?: CameraBrand,
    cloudOverride?: CloudProvider
  ) => {
    const activeBrand = brandOverride ?? selectedBrand;
    const activeCloud = cloudOverride ?? selectedCloud;

    const userMessage: AssistantMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      content: text,
    };

    const reply = generateLocalAssistantReply(text, activeBrand, activeCloud);
    if (reply.suggestedBrand) setSelectedBrand(reply.suggestedBrand);
    if (reply.suggestedCloud) setSelectedCloud(reply.suggestedCloud);

    setMessages((prev) => [...prev, userMessage, reply]);
  };

  const handleResetChat = () => {
    setMessages([createInitialAssistantMessage(selectedBrand, selectedCloud)]);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-100 flex flex-col">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0a0f1c]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
              <Shield className="h-5 w-5" />
              <Camera className="absolute h-2.5 w-2.5 text-white" />
            </span>
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-base font-bold tracking-tight text-white">SovereignCam</span>
              <span className="hidden rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-300 sm:inline-block">
                SovereignCAM.com
              </span>
              <span className="hidden rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 xl:inline-block">
                Zero-Custody Live Preview
              </span>
            </span>
          </button>

          {/* Primary Tabs (Desktop) */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    active
                      ? 'bg-slate-800 text-white shadow-inner'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Compact mobile badge */}
          <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-300 whitespace-nowrap shrink-0 lg:hidden">
            0 MB Disk
          </span>
        </div>

        {/* Mobile / Tablet Scrollable Tab Bar */}
        <nav
          aria-label="Primary sections mobile"
          className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-800/80 px-4 py-2 lg:hidden"
        >
          {NAV_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-400 border border-transparent hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <OverviewTab
            onOpenPrototype={handleOpenPrototype}
            onOpenAssistant={() => setDrawerOpen(true)}
          />
        )}

        {activeTab === 'prototype' && (
          <PrototypeTab
            activeScreen={prototypeScreen}
            setActiveScreen={setPrototypeScreen}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            selectedCloud={selectedCloud}
            setSelectedCloud={setSelectedCloud}
            onOpenAssistant={() => setDrawerOpen(true)}
          />
        )}

        {activeTab === 'edge-ai' && <EdgeAiTab />}

        {activeTab === 'assistant' && (
          <SetupAssistant
            mode="page"
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            selectedCloud={selectedCloud}
            setSelectedCloud={setSelectedCloud}
            messages={messages}
            onSendMessage={handleSendMessage}
            onResetChat={handleResetChat}
            onJumpToScreen3={handleJumpToScreen3}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070b14] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-semibold text-slate-200">SovereignCam</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-400">SovereignCAM.com</span>
            <span aria-hidden="true">·</span>
            <span>Zero-Custody BYOC CCTV Privacy Bridge</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleOpenPrototype(0)}
              className="hover:text-emerald-400 transition-colors"
            >
              Prototype
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('edge-ai')}
              className="hover:text-emerald-400 transition-colors"
            >
              Edge AI
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hover:text-emerald-400 transition-colors"
            >
              AI Setup Drawer
            </button>
          </div>
        </div>
      </footer>

      {/* Persistent Floating "AI Setup" Chat Button */}
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-950/50 transition-transform hover:scale-[1.02] hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          aria-label="Open AI Setup Assistant"
        >
          <MessageSquareText className="h-4 w-4" />
          <span>AI Setup</span>
        </button>
      )}

      {/* Slide-Over AI Setup Assistant Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="AI Setup Assistant"
        >
          <button
            type="button"
            aria-label="Close AI Setup drawer overlay"
            className="flex-1 cursor-default"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="flex h-full w-full max-w-lg flex-col border-l border-slate-800 bg-[#0a0f1c] shadow-2xl animate-drawer-in">
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-[#070b14] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">AI Setup Assistant</h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    SovereignCam · {selectedBrand} → {selectedCloud}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close AI Setup Assistant"
                className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1">
              <SetupAssistant
                mode="drawer"
                selectedBrand={selectedBrand}
                setSelectedBrand={setSelectedBrand}
                selectedCloud={selectedCloud}
                setSelectedCloud={setSelectedCloud}
                messages={messages}
                onSendMessage={handleSendMessage}
                onResetChat={handleResetChat}
                onJumpToScreen3={handleJumpToScreen3}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
