import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  Download,
  Sun,
  Moon,
  RotateCcw,
  ExternalLink,
  Code2,
  Eye,
  Sliders,
  Activity,
  Layers,
} from 'lucide-react';
import {
  INITIAL_README_CONFIG,
  ReadmeConfig,
  BadgeStyle,
  compileReadmeMarkdown,
  METRICS_WORKFLOW_YAML,
} from './data/profileSpec';
import { GitHubReadmePreview } from './components/GitHubReadmePreview';

type ActiveSection = 'preview' | 'studio' | 'benchmarks' | 'telemetry';

export function App() {
  const [config, setConfig] = useState<ReadmeConfig>(INITIAL_README_CONFIG);
  const [activeSection, setActiveSection] = useState<ActiveSection>('preview');
  const [githubTheme, setGithubTheme] = useState<'dark' | 'light'>('dark');
  const [copiedTarget, setCopiedTarget] = useState<'readme' | 'workflow' | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('aria');

  const compiledMarkdown = useMemo(() => compileReadmeMarkdown(config), [config]);

  const markdownStats = useMemo(() => {
    const lines = compiledMarkdown.split('\n').length;
    const bytes = new Blob([compiledMarkdown]).size;
    return { lines, bytes };
  }, [compiledMarkdown]);

  const handleCopy = async (text: string, target: 'readme' | 'workflow') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 2200);
    }
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setConfig(INITIAL_README_CONFIG);
  };

  const selectedProject =
    config.projects.find((p) => p.id === selectedProjectId) || config.projects[0];

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#0D1117]/95 backdrop-blur border-b border-[#21262D] px-6 py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('preview');
          }}
          className="text-base font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0"
        >
          Dhruv Patel
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#8B949E]">
          <button
            type="button"
            onClick={() => setActiveSection('preview')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
              activeSection === 'preview'
                ? 'text-white border-b-2 border-[#2F81F7]'
                : 'hover:text-white'
            }`}
          >
            Profile Preview
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('studio')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
              activeSection === 'studio'
                ? 'text-white border-b-2 border-[#2F81F7]'
                : 'hover:text-white'
            }`}
          >
            Markdown Studio
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('benchmarks')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
              activeSection === 'benchmarks'
                ? 'text-white border-b-2 border-[#2F81F7]'
                : 'hover:text-white'
            }`}
          >
            Systems Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('telemetry')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
              activeSection === 'telemetry'
                ? 'text-white border-b-2 border-[#2F81F7]'
                : 'hover:text-white'
            }`}
          >
            SVG Telemetry
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleCopy(compiledMarkdown, 'readme')}
            className="px-4 py-2 text-xs font-medium text-white bg-[#2F81F7] hover:bg-[#388BFD] rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
          >
            {copiedTarget === 'readme' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied README.md</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy README.md</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Container (1440px desktop baseline) */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Workbench Summary & Controls Strip */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#21262D]">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-[#8B949E]">
              GITHUB PROFILE SPECIFICATION · @{config.githubUsername} · ZERO-EMOJI ARCHITECTURE
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
              AI/ML Systems Engineering README Workbench
            </h1>
            <p className="text-sm text-[#8B949E] leading-relaxed">
              Your repository <code className="text-[#E6EDF3] font-mono">/README.md</code> and{' '}
              <code className="text-[#E6EDF3] font-mono">/.github/workflows/metrics.yml</code> have
              been upgraded on disk with end-to-end ASCII inference pipelines, quantitative model
              benchmarks, and all three generated SVG telemetry views.
            </p>
          </div>

          {/* Interactive Workspace Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Mobile View Switcher */}
            <div className="flex md:hidden items-center gap-1 p-1 bg-[#161B22] border border-[#30363D] rounded-md">
              {(
                [
                  { id: 'preview', label: 'Preview' },
                  { id: 'studio', label: 'Studio' },
                  { id: 'benchmarks', label: 'Systems' },
                  { id: 'telemetry', label: 'Telemetry' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    activeSection === tab.id
                      ? 'bg-[#2F81F7] text-white'
                      : 'text-[#8B949E] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* GitHub Canvas Theme Toggle */}
            <div className="flex items-center gap-1 p-1 bg-[#161B22] border border-[#30363D] rounded-md">
              <button
                type="button"
                onClick={() => setGithubTheme('dark')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  githubTheme === 'dark'
                    ? 'bg-[#21262D] text-white'
                    : 'text-[#8B949E] hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>GitHub Dark</span>
              </button>
              <button
                type="button"
                onClick={() => setGithubTheme('light')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  githubTheme === 'light'
                    ? 'bg-white text-[#1F2328]'
                    : 'text-[#8B949E] hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>GitHub Light</span>
              </button>
            </div>

            {/* Badge Style Selector */}
            <div className="flex items-center gap-1 p-1 bg-[#161B22] border border-[#30363D] rounded-md">
              {(['flat-square', 'flat', 'for-the-badge'] as BadgeStyle[]).map((styleOption) => (
                <button
                  key={styleOption}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, badgeStyle: styleOption }))}
                  className={`px-2.5 py-1.5 text-xs font-mono rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    config.badgeStyle === styleOption
                      ? 'bg-[#2F81F7] text-white'
                      : 'text-[#8B949E] hover:text-white'
                  }`}
                >
                  {styleOption}
                </button>
              ))}
            </div>

            {/* Download README.md button */}
            <button
              type="button"
              onClick={() => handleDownload('README.md', compiledMarkdown)}
              className="px-3.5 py-2 text-xs font-medium text-[#E6EDF3] bg-[#161B22] hover:bg-[#21262D] border border-[#30363D] rounded-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .md</span>
            </button>
          </div>
        </section>

        {/* Key Profile Metrics Bar (Full-Width Tabular Row) */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#21262D] bg-[#161B22]/50 divide-y lg:divide-y-0 lg:divide-x divide-[#21262D] font-mono tabular-nums">
          <div className="p-4 space-y-1">
            <div className="text-xs text-[#8B949E]">CLINICAL SCREENER BENCHMARK</div>
            <div className="text-xl font-semibold text-white">0.947 ROC-AUC</div>
            <div className="text-xs text-[#8B949E]">96.4% Recall · XGBoost + SHAP</div>
          </div>
          <div className="p-4 space-y-1">
            <div className="text-xs text-[#8B949E]">EDGE VISION RUNTIME</div>
            <div className="text-xl font-semibold text-white">RPi 5 + Hailo-8L</div>
            <div className="text-xs text-[#8B949E]">YOLOv11n · TACO & FloW Datasets</div>
          </div>
          <div className="p-4 space-y-1">
            <div className="text-xs text-[#8B949E]">SELF-HEALING KUBERNETES</div>
            <div className="text-xl font-semibold text-white">IsoForest + Z-Score</div>
            <div className="text-xs text-[#8B949E]">Live Prometheus Auto-Remediation</div>
          </div>
          <div className="p-4 space-y-1">
            <div className="text-xs text-[#8B949E]">COMPILED SPECIFICATION</div>
            <div className="text-xl font-semibold text-white">
              {markdownStats.lines} Lines · {(markdownStats.bytes / 1024).toFixed(1)} KB
            </div>
            <div className="text-xs text-[#3FB950]">0 Emojis · 3 Automated SVGs</div>
          </div>
        </section>

        {/* VIEW 1: LIVE GITHUB PROFILE PREVIEW */}
        {activeSection === 'preview' && (
          <div className="space-y-4">
            {/* Section Visibility Toggles */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-[#161B22] border border-[#21262D] rounded-md text-xs">
              <div className="flex items-center gap-2 text-[#8B949E] font-medium">
                <Sliders className="w-3.5 h-3.5 text-[#2F81F7]" />
                <span>Interactive Section Modules:</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {(
                  [
                    { key: 'showTypingHeader', label: 'Typing Header SVG' },
                    { key: 'showArchitectureDiagram', label: 'ASCII Master Pipeline' },
                    { key: 'showBenchmarkTable', label: 'Quantitative Benchmark Matrix' },
                    { key: 'showSystemDeepDives', label: 'System Deep-Dives' },
                    { key: 'showResearchTrack', label: '2026 Research Track' },
                    { key: 'showSvgTelemetry', label: '3-Panel SVG Telemetry' },
                  ] as const
                ).map((toggle) => (
                  <label
                    key={toggle.key}
                    className="inline-flex items-center gap-2 cursor-pointer select-none text-[#E6EDF3]"
                  >
                    <input
                      type="checkbox"
                      checked={config[toggle.key]}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, [toggle.key]: e.target.checked }))
                      }
                      className="rounded border-[#30363D] bg-[#0D1117] text-[#2F81F7] focus:ring-0"
                    />
                    <span>{toggle.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <GitHubReadmePreview config={config} githubTheme={githubTheme} />
          </div>
        )}

        {/* VIEW 2: SPLIT MARKDOWN STUDIO & CUSTOMIZER */}
        {activeSection === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Structured Profile Editor */}
            <div className="lg:col-span-5 border border-[#21262D] bg-[#161B22]/60 rounded-lg p-5 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#21262D]">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#2F81F7]" />
                  <h2 className="text-base font-semibold text-white font-display">
                    Profile Specification Parameters
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-[#8B949E] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[#8B949E]">DISPLAY NAME</label>
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) => setConfig((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded text-sm text-white focus:outline-none focus:border-[#2F81F7]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-[#8B949E]">
                    ENGINEERING HEADLINE POSITIONING
                  </label>
                  <textarea
                    rows={2}
                    value={config.headline}
                    onChange={(e) => setConfig((prev) => ({ ...prev, headline: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded text-sm text-white focus:outline-none focus:border-[#2F81F7]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[#8B949E]">LOCATION</label>
                    <input
                      type="text"
                      value={config.location}
                      onChange={(e) => setConfig((prev) => ({ ...prev, location: e.target.value }))}
                      className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded text-xs text-white font-mono focus:outline-none focus:border-[#2F81F7]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block font-mono text-[#8B949E]">STATUS BADGE</label>
                    <input
                      type="text"
                      value={config.statusLabel}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, statusLabel: e.target.value }))
                      }
                      className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded text-xs text-white font-mono focus:outline-none focus:border-[#2F81F7]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-[#8B949E]">ACADEMIC CREDENTIAL</label>
                  <input
                    type="text"
                    value={config.education}
                    onChange={(e) => setConfig((prev) => ({ ...prev, education: e.target.value }))}
                    className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded text-xs text-white font-mono focus:outline-none focus:border-[#2F81F7]"
                  />
                </div>

                <div className="pt-3 border-t border-[#21262D] space-y-3">
                  <div className="font-mono text-[#8B949E]">
                    EDIT FEATURED SYSTEM BENCHMARKS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {config.projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjectId(p.id)}
                        className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                          selectedProjectId === p.id
                            ? 'bg-[#2F81F7]/15 border-[#2F81F7] text-white'
                            : 'bg-[#0D1117] border-[#30363D] text-[#8B949E] hover:text-white'
                        }`}
                      >
                        {p.shortName}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div>
                      <label className="block font-mono text-[11px] text-[#8B949E] mb-1">
                        CORE ARCHITECTURE ({selectedProject.shortName})
                      </label>
                      <input
                        type="text"
                        value={selectedProject.coreArchitecture}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig((prev) => ({
                            ...prev,
                            projects: prev.projects.map((proj) =>
                              proj.id === selectedProject.id
                                ? { ...proj, coreArchitecture: val }
                                : proj
                            ),
                          }));
                        }}
                        className="w-full px-3 py-1.5 bg-[#0D1117] border border-[#30363D] rounded text-xs text-white font-mono focus:outline-none focus:border-[#2F81F7]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-[#8B949E] mb-1">
                        EMPIRICAL METRICS & VALIDATION
                      </label>
                      <input
                        type="text"
                        value={selectedProject.empiricalMetrics}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig((prev) => ({
                            ...prev,
                            projects: prev.projects.map((proj) =>
                              proj.id === selectedProject.id
                                ? { ...proj, empiricalMetrics: val }
                                : proj
                            ),
                          }));
                        }}
                        className="w-full px-3 py-1.5 bg-[#0D1117] border border-[#30363D] rounded text-xs text-white font-mono focus:outline-none focus:border-[#2F81F7]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Compiled Raw Markdown Inspector */}
            <div className="lg:col-span-7 border border-[#21262D] bg-[#0D1117] rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-[#21262D]">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <Code2 className="w-4 h-4 text-[#2F81F7]" />
                  <span className="text-white font-semibold">/README.md</span>
                  <span className="text-[#8B949E]">·</span>
                  <span className="text-[#8B949E] tabular-nums">
                    {markdownStats.lines} lines · {markdownStats.bytes} bytes
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSection('preview')}
                    className="px-2.5 py-1 text-xs font-medium text-[#8B949E] hover:text-white border border-[#30363D] rounded inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Rendered View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(compiledMarkdown, 'readme')}
                    className="px-3 py-1 text-xs font-medium text-white bg-[#238636] hover:bg-[#2EA043] rounded inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedTarget === 'readme' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Raw Markdown</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs font-mono text-[#E6EDF3] overflow-x-auto max-h-[680px] overflow-y-auto leading-relaxed select-all">
                {compiledMarkdown}
              </pre>
            </div>
          </div>
        )}

        {/* VIEW 3: SYSTEMS ARCHITECTURE & BENCHMARK MATRIX */}
        {activeSection === 'benchmarks' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
              <div>
                <h2 className="text-lg font-semibold text-white font-display">
                  Applied AI/ML Systems Architecture & Empirical Matrix
                </h2>
                <p className="text-xs text-[#8B949E]">
                  Detailed architectural breakdown of the 4 flagship systems featured in your
                  upgraded GitHub profile.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#8B949E]">
                <Layers className="w-4 h-4 text-[#2F81F7]" />
                <span>4 Production Pipelines Verified</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {config.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="border border-[#21262D] bg-[#161B22]/40 rounded-lg p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#21262D] pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#8B949E]">
                        <span>SYSTEM {proj.index}</span>
                        <span>·</span>
                        <span>{proj.domain}</span>
                        {proj.recognition && (
                          <>
                            <span>·</span>
                            <span className="text-[#3FB950]">{proj.recognition}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white font-display">{proj.name}</h3>
                    </div>
                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 text-xs font-mono text-[#2F81F7] border border-[#30363D] hover:border-[#2F81F7] rounded inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Inspect Repository</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* 3-Column Quantitative Benchmark Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#21262D] bg-[#0D1117] divide-y sm:divide-y-0 sm:divide-x divide-[#21262D] font-mono tabular-nums">
                    {proj.keyBenchmarks.map((bm) => (
                      <div key={bm.metric} className="p-3.5 space-y-0.5">
                        <div className="text-[11px] text-[#8B949E]">{bm.metric}</div>
                        <div className="text-sm font-semibold text-white">{bm.value}</div>
                        <div className="text-[11px] text-[#8B949E]">{bm.context}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono text-[#8B949E]">
                      INFERENCE & REMEDIATION DATAFLOW PIPELINE
                    </div>
                    <pre className="p-4 rounded bg-[#0D1117] border border-[#21262D] font-mono text-xs text-[#E6EDF3] overflow-x-auto leading-snug">
                      {proj.asciiPipeline}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                    {proj.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="p-3.5 border border-[#21262D] bg-[#0D1117]/60 rounded space-y-1"
                      >
                        <div className="text-xs font-semibold text-white">{spec.label}</div>
                        <p className="text-xs text-[#8B949E] leading-relaxed">{spec.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: GITHUB ACTIONS WORKFLOW & LOCAL SVG TELEMETRY INSPECTOR */}
        {activeSection === 'telemetry' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
              <div>
                <h2 className="text-lg font-semibold text-white font-display">
                  Automated GitHub Actions SVG Telemetry & Workflow Spec
                </h2>
                <p className="text-xs text-[#8B949E]">
                  Your repository generates 3 SVG artifacts daily via{' '}
                  <code className="text-[#E6EDF3] font-mono">lowlighter/metrics</code>. Previously
                  only <code className="text-[#E6EDF3] font-mono">metrics.isocalendar.svg</code> was
                  embedded—now all 3 are integrated into a unified telemetry table.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(METRICS_WORKFLOW_YAML, 'workflow')}
                className="px-3.5 py-2 text-xs font-medium text-white bg-[#238636] hover:bg-[#2EA043] rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedTarget === 'workflow' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied metrics.yml</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy .github/workflows/metrics.yml</span>
                  </>
                )}
              </button>
            </div>

            {/* Live Local SVG Artifacts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="border border-[#21262D] bg-[#161B22]/40 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-semibold">/metrics.stats.svg</span>
                  <span className="text-[#3FB950]">NOW EMBEDDED IN README.MD</span>
                </div>
                <div className="p-4 bg-white rounded flex justify-center">
                  <img
                    src="/metrics.stats.svg"
                    alt="metrics.stats.svg preview"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>

              <div className="border border-[#21262D] bg-[#161B22]/40 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-semibold">/metrics.languages.svg</span>
                  <span className="text-[#3FB950]">NOW EMBEDDED IN README.MD</span>
                </div>
                <div className="p-4 bg-white rounded flex justify-center">
                  <img
                    src="/metrics.languages.svg"
                    alt="metrics.languages.svg preview"
                    className="max-w-full h-auto"
                  />
                </div>
              </div>

              <div className="lg:col-span-2 border border-[#21262D] bg-[#161B22]/40 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-semibold">/metrics.isocalendar.svg</span>
                  <span className="text-[#2F81F7]">HALF-YEAR ISOMETRIC COMMIT VELOCITY</span>
                </div>
                <div className="p-4 bg-white rounded flex justify-center">
                  <img
                    src="/metrics.isocalendar.svg"
                    alt="metrics.isocalendar.svg preview"
                    className="max-w-[720px] w-full h-auto"
                  />
                </div>
              </div>
            </div>

            {/* Upgraded GitHub Actions YAML */}
            <div className="border border-[#21262D] bg-[#0D1117] rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-[#21262D] text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#2F81F7]" />
                  <span className="text-white font-semibold">/.github/workflows/metrics.yml</span>
                  <span className="text-[#8B949E]">·</span>
                  <span className="text-[#8B949E]">Daily 00:00 UTC + Push Trigger</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload('metrics.yml', METRICS_WORKFLOW_YAML)}
                  className="text-[#2F81F7] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download YAML</span>
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-[#E6EDF3] overflow-x-auto leading-relaxed">
                {METRICS_WORKFLOW_YAML}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* Quiet Engineering Footer */}
      <footer className="border-t border-[#21262D] py-5 px-6 text-xs text-[#8B949E] font-mono">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            Dhruv Patel (@{config.githubUsername}) · Applied AI/ML & Computer Vision Systems
            Profile
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${config.email}`} className="hover:text-white transition-colors">
              {config.email}
            </a>
            <span>·</span>
            <a
              href={config.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href={`https://github.com/${config.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default App;
