import React, { useState } from 'react';
import { ExternalLink, BookOpen, GitCommit } from 'lucide-react';
import { ReadmeConfig, MASTER_ARCHITECTURE_ASCII } from '../data/profileSpec';

interface GitHubReadmePreviewProps {
  config: ReadmeConfig;
  githubTheme: 'dark' | 'light';
}

interface ResilientBadgeProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  fallbackValue?: string;
  accentColor?: string;
  href?: string;
}

const ResilientBadge: React.FC<ResilientBadgeProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackValue,
  accentColor = '#2F81F7',
  href,
}) => {
  const [failed, setFailed] = useState(false);

  const content = !failed ? (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="inline-block h-5 align-middle"
    />
  ) : (
    <span className="inline-flex items-center text-[11px] font-mono leading-none border border-neutral-700 overflow-hidden align-middle">
      <span className="px-1.5 py-1 bg-[#0D1117] text-neutral-300">{fallbackLabel}</span>
      {fallbackValue && (
        <span className="px-1.5 py-1 text-white font-medium" style={{ backgroundColor: accentColor }}>
          {fallbackValue}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block hover:opacity-90 transition-opacity"
      >
        {content}
      </a>
    );
  }

  return content;
};

export const GitHubReadmePreview: React.FC<GitHubReadmePreviewProps> = ({ config, githubTheme }) => {
  const [typingImgFailed, setTypingImgFailed] = useState(false);
  const [streakImgFailed, setStreakImgFailed] = useState(false);

  const isDark = githubTheme === 'dark';

  const surfaceBg = isDark ? 'bg-[#0D1117] text-[#E6EDF3]' : 'bg-white text-[#1F2328]';
  const borderCol = isDark ? 'border-[#30363D]' : 'border-[#D0D7DE]';
  const subtleBg = isDark ? 'bg-[#161B22]' : 'bg-[#F6F8FA]';
  const mutedText = isDark ? 'text-[#8B949E]' : 'text-[#656D76]';
  const linkCol = isDark ? 'text-[#2F81F7]' : 'text-[#0969DA]';
  const codeBg = isDark ? 'bg-[#161B22] text-[#E6EDF3]' : 'bg-[#F6F8FA] text-[#1F2328]';
  const inlineCodeBg = isDark
    ? 'bg-[#6E7681]/25 text-[#E6EDF3]'
    : 'bg-[#EFF1F3] text-[#1F2328]';

  const style = config.badgeStyle;
  const emailEncoded = encodeURIComponent(config.email);

  return (
    <div className={`rounded-lg border ${borderCol} ${surfaceBg} overflow-hidden transition-colors duration-150`}>
      {/* GitHub Repository File Header Bar */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b ${borderCol} ${subtleBg} text-xs font-mono`}
      >
        <div className="flex items-center gap-2">
          <BookOpen className={`w-3.5 h-3.5 ${mutedText}`} />
          <span className={mutedText}>{config.githubUsername}</span>
          <span className={mutedText}>/</span>
          <span className="font-semibold">README.md</span>
        </div>
        <div className={`flex items-center gap-3 ${mutedText}`}>
          <span className="inline-flex items-center gap-1.5">
            <GitCommit className="w-3.5 h-3.5" />
            <span>main</span>
          </span>
          <span>·</span>
          <span>Zero-Emoji Systems Spec</span>
        </div>
      </div>

      {/* Rendered GitHub Markdown Body */}
      <div className="p-6 md:p-10 space-y-8 text-[15px] leading-relaxed">
        {/* Masthead */}
        <div className={`text-center space-y-4 pb-6 border-b ${borderCol}`}>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight font-display">
            {config.name}
          </h1>
          <p className="font-semibold max-w-3xl mx-auto text-sm md:text-base">
            {config.headline}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
            <code className={`px-2 py-0.5 rounded ${inlineCodeBg}`}>{config.location}</code>
            <span className={mutedText}>·</span>
            <code className={`px-2 py-0.5 rounded ${inlineCodeBg}`}>{config.origin}</code>
            <span className={mutedText}>·</span>
            <code className={`px-2 py-0.5 rounded ${inlineCodeBg}`}>{config.education}</code>
          </div>

          {config.showTypingHeader && (
            <div className="pt-1 flex justify-center">
              {!typingImgFailed ? (
                <img
                  src="https://readme-typing-svg.demolab.com/?lines=End-to-End+Applied+ML+Systems+Engineering;Real-Time+Computer+Vision+%26+Edge+NPU+Inference;Self-Healing+Kubernetes+Telemetry+%26+MLOps;High-Recall+Clinical+Risk+Modeling+(XGBoost+%2B+SHAP)&font=JetBrains+Mono&center=true&width=620&height=42&color=2F81F7&vCenter=true&size=16&pause=1200"
                  alt="Engineering Focus"
                  referrerPolicy="no-referrer"
                  onError={() => setTypingImgFailed(true)}
                  className="max-w-full h-auto"
                />
              ) : (
                <div className="font-mono text-xs md:text-sm text-[#2F81F7] py-1.5 px-4 border border-[#2F81F7]/30 bg-[#2F81F7]/5">
                  End-to-End Applied ML Systems Engineering · Real-Time Computer Vision & Edge NPU Inference
                </div>
              )}
            </div>
          )}

          {/* Contact & Status Badges */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <ResilientBadge
              href={`mailto:${config.email}`}
              src={`https://img.shields.io/badge/EMAIL-${emailEncoded}-161B22?style=${style}&logo=gmail&logoColor=EA4335&labelColor=0D1117`}
              alt="Email"
              fallbackLabel="EMAIL"
              fallbackValue={config.email}
              accentColor="#161B22"
            />
            <ResilientBadge
              href={config.linkedinUrl}
              src={`https://img.shields.io/badge/LINKEDIN-${config.linkedinHandle.replace(/-/g, '--')}-161B22?style=${style}&logo=linkedin&logoColor=0A66C2&labelColor=0D1117`}
              alt="LinkedIn"
              fallbackLabel="LINKEDIN"
              fallbackValue={config.linkedinHandle}
              accentColor="#0A66C2"
            />
            <ResilientBadge
              href={`https://github.com/${config.githubUsername}`}
              src={`https://img.shields.io/badge/STATUS-${encodeURIComponent(config.statusLabel)}-161B22?style=${style}&labelColor=0D1117&color=238636`}
              alt="Internship Status"
              fallbackLabel="STATUS"
              fallbackValue={config.statusLabel}
              accentColor="#238636"
            />
            <ResilientBadge
              src={`https://komarev.com/ghpvc/?username=${config.githubUsername}&label=PROFILE+VIEWS&color=2F81F7&style=${style}`}
              alt="Profile Views"
              fallbackLabel="PROFILE VIEWS"
              fallbackValue="ACTIVE"
              accentColor="#2F81F7"
            />
          </div>
        </div>

        {/* Section 01: Systems Engineering Profile */}
        <section className="space-y-4">
          <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
            01. Systems Engineering Profile & End-to-End ML Workflow
          </h2>
          <p className="leading-relaxed">
            I design, train, and deploy applied machine learning systems with a focus on{' '}
            <strong>computer vision</strong>, <strong>embedded edge inference</strong>, and{' '}
            <strong>automated infrastructure reliability</strong>. Rather than stopping at isolated
            notebook experiments, my work covers the full lifecycle from dataset curation and model
            optimization to containerized API serving and hardware-accelerated edge execution.
          </p>

          {config.showArchitectureDiagram && (
            <pre
              className={`p-4 rounded-md border ${borderCol} ${codeBg} font-mono text-[11px] md:text-xs leading-snug overflow-x-auto`}
            >
              {MASTER_ARCHITECTURE_ASCII}
            </pre>
          )}

          <div className="overflow-x-auto">
            <table className={`w-full border-collapse border ${borderCol} text-sm`}>
              <thead>
                <tr className={subtleBg}>
                  <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold w-[26%]`}>
                    Engineering Pillar
                  </th>
                  <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold`}>
                    Production Scope & Implementation Focus
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={`border ${borderCol} px-3.5 py-2.5 font-semibold align-top`}>
                    Computer Vision & Edge AI
                  </td>
                  <td className={`border ${borderCol} px-3.5 py-2.5`}>
                    Real-time object detection and multi-class severity grading using{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      YOLOv11n
                    </code>{' '}
                    and{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      OpenCV
                    </code>
                    , deployed across cloud endpoints and embedded{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Raspberry Pi 5 + Hailo-8L
                    </code>{' '}
                    hardware.
                  </td>
                </tr>
                <tr className={isDark ? 'bg-[#161B22]/40' : 'bg-[#F6F8FA]/60'}>
                  <td className={`border ${borderCol} px-3.5 py-2.5 font-semibold align-top`}>
                    MLOps & Self-Healing Infra
                  </td>
                  <td className={`border ${borderCol} px-3.5 py-2.5`}>
                    Unsupervised telemetry anomaly detection on live{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Prometheus
                    </code>{' '}
                    time-series streams using{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Isolation Forest
                    </code>{' '}
                    and statistical thresholding to trigger automated{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Kubernetes
                    </code>{' '}
                    remediation.
                  </td>
                </tr>
                <tr>
                  <td className={`border ${borderCol} px-3.5 py-2.5 font-semibold align-top`}>
                    Tabular ML & Explainability
                  </td>
                  <td className={`border ${borderCol} px-3.5 py-2.5`}>
                    High-sensitivity clinical risk stratification with{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      XGBoost
                    </code>
                    ,{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      scikit-learn
                    </code>
                    , and{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      SHAP
                    </code>{' '}
                    feature attribution tuned for recall-critical screening environments.
                  </td>
                </tr>
                <tr className={isDark ? 'bg-[#161B22]/40' : 'bg-[#F6F8FA]/60'}>
                  <td className={`border ${borderCol} px-3.5 py-2.5 font-semibold align-top`}>
                    Inference APIs & Tooling
                  </td>
                  <td className={`border ${borderCol} px-3.5 py-2.5`}>
                    Low-latency model serving with{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      FastAPI
                    </code>
                    , geospatial state persistence via{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      SQLite
                    </code>
                    , containerized{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Docker
                    </code>{' '}
                    runtimes, and operational inspection dashboards in{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      React
                    </code>{' '}
                    and{' '}
                    <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${inlineCodeBg}`}>
                      Streamlit
                    </code>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 02: Quantitative Model & System Benchmarks */}
        {config.showBenchmarkTable && (
          <section className="space-y-4">
            <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
              02. Quantitative Model & System Benchmarks
            </h2>
            <div className="overflow-x-auto">
              <table className={`w-full border-collapse border ${borderCol} text-sm tabular-nums`}>
                <thead>
                  <tr className={subtleBg}>
                    <th className={`border ${borderCol} px-3 py-2.5 text-left font-semibold`}>System</th>
                    <th className={`border ${borderCol} px-3 py-2.5 text-left font-semibold`}>Domain</th>
                    <th className={`border ${borderCol} px-3 py-2.5 text-left font-semibold`}>
                      Core Architecture
                    </th>
                    <th className={`border ${borderCol} px-3 py-2.5 text-left font-semibold`}>
                      Runtime & Target Stack
                    </th>
                    <th className={`border ${borderCol} px-3 py-2.5 text-left font-semibold`}>
                      Empirical Metrics & Recognition
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {config.projects.map((p, idx) => (
                    <tr
                      key={p.id}
                      className={idx % 2 === 1 ? (isDark ? 'bg-[#161B22]/40' : 'bg-[#F6F8FA]/60') : ''}
                    >
                      <td className={`border ${borderCol} px-3 py-2.5 font-semibold align-top`}>
                        {p.repoUrl ? (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${linkCol} hover:underline inline-flex items-center gap-1`}
                          >
                            <span>{p.shortName}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          <span>{p.shortName}</span>
                        )}
                      </td>
                      <td className={`border ${borderCol} px-3 py-2.5 align-top`}>{p.domain}</td>
                      <td className={`border ${borderCol} px-3 py-2.5 font-mono text-xs align-top`}>
                        {p.coreArchitecture}
                      </td>
                      <td className={`border ${borderCol} px-3 py-2.5 text-xs align-top`}>
                        {p.runtimeStack}
                      </td>
                      <td className={`border ${borderCol} px-3 py-2.5 font-medium align-top`}>
                        {p.empiricalMetrics}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 03: Featured Engineering Systems Deep-Dives */}
        {config.showSystemDeepDives && (
          <section className="space-y-6">
            <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
              03. Featured Engineering Systems — Architectural Specifications
            </h2>

            <div className="space-y-8">
              {config.projects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`space-y-3 ${idx > 0 ? `pt-6 border-t ${borderCol}` : ''}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base md:text-lg font-semibold font-display">
                      <span className={`font-mono text-sm mr-2 ${mutedText}`}>{project.index}</span>
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkCol} hover:underline`}
                        >
                          {project.name}
                        </a>
                      ) : (
                        <span>{project.name}</span>
                      )}
                    </h3>
                    {project.recognition && (
                      <span className={`text-xs font-mono ${mutedText}`}>{project.recognition}</span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed">
                    <strong>Objective:</strong> {project.objective}
                  </p>

                  <pre
                    className={`p-3.5 rounded-md border ${borderCol} ${codeBg} font-mono text-[11px] md:text-xs leading-snug overflow-x-auto`}
                  >
                    {project.asciiPipeline}
                  </pre>

                  <ul className="list-disc pl-5 space-y-1.5 text-sm">
                    {project.specs.map((spec, sIdx) => (
                      <li key={sIdx}>
                        <strong>{spec.label}:</strong> {spec.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 04: Technical Stack & Production Tooling */}
        <section className="space-y-4">
          <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
            04. Technical Stack & Production Tooling
          </h2>
          <div className="overflow-x-auto">
            <table className={`w-full border-collapse border ${borderCol} text-sm`}>
              <thead>
                <tr className={subtleBg}>
                  <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold w-[24%]`}>
                    Domain
                  </th>
                  <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold w-[44%]`}>
                    Technologies & Frameworks
                  </th>
                  <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold w-[32%]`}>
                    Applied Engineering Context
                  </th>
                </tr>
              </thead>
              <tbody>
                {config.stackCategories.map((cat, idx) => (
                  <tr
                    key={cat.domain}
                    className={idx % 2 === 1 ? (isDark ? 'bg-[#161B22]/40' : 'bg-[#F6F8FA]/60') : ''}
                  >
                    <td className={`border ${borderCol} px-3.5 py-3 font-semibold align-top`}>
                      {cat.domain}
                    </td>
                    <td className={`border ${borderCol} px-3.5 py-3 align-top`}>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.badges.map((b) => {
                          const logoParams = b.logo
                            ? `&logo=${b.logo}&logoColor=${b.logoColor || 'white'}`
                            : '';
                          return (
                            <ResilientBadge
                              key={b.label}
                              src={`https://img.shields.io/badge/${b.slug}-${b.color}?style=${style}${logoParams}`}
                              alt={b.label}
                              fallbackLabel={b.label}
                              accentColor={`#${b.color}`}
                            />
                          );
                        })}
                      </div>
                    </td>
                    <td className={`border ${borderCol} px-3.5 py-3 text-xs leading-relaxed align-top`}>
                      {cat.appliedContext}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 05: Active Research & Engineering Track */}
        {config.showResearchTrack && (
          <section className="space-y-4">
            <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
              05. Active Research & Engineering Track (2026)
            </h2>
            <div className="overflow-x-auto">
              <table className={`w-full border-collapse border ${borderCol} text-sm`}>
                <thead>
                  <tr className={subtleBg}>
                    <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold w-[28%]`}>
                      Focus Track
                    </th>
                    <th className={`border ${borderCol} px-3.5 py-2.5 text-left font-semibold`}>
                      Technical Scope & Implementation Milestones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {config.researchTracks.map((item, idx) => (
                    <tr
                      key={item.track}
                      className={idx % 2 === 1 ? (isDark ? 'bg-[#161B22]/40' : 'bg-[#F6F8FA]/60') : ''}
                    >
                      <td className={`border ${borderCol} px-3.5 py-2.5 font-semibold align-top`}>
                        {item.track}
                      </td>
                      <td className={`border ${borderCol} px-3.5 py-2.5`}>{item.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Section 06: Repository Telemetry & Commit Consistency */}
        {config.showSvgTelemetry && (
          <section className="space-y-4">
            <h2 className={`text-lg md:text-xl font-semibold pb-2 border-b ${borderCol} font-display`}>
              06. Repository Telemetry & Commit Consistency
            </h2>
            <div className={`grid grid-cols-1 md:grid-cols-2 border ${borderCol}`}>
              <div className={`p-4 border-b md:border-b-0 md:border-r ${borderCol} flex items-center justify-center`}>
                <img
                  src="/metrics.stats.svg"
                  alt="GitHub Repository & Commit Telemetry"
                  className="w-full h-auto max-w-[460px]"
                />
              </div>
              <div className="p-4 flex flex-col items-center justify-between gap-4">
                <img
                  src="/metrics.languages.svg"
                  alt="Language Distribution"
                  className="w-full h-auto max-w-[460px]"
                />
                {!streakImgFailed ? (
                  <img
                    src={`https://streak-stats.demolab.com/?user=${config.githubUsername}&theme=tokyonight&hide_border=true&background=0D1117&ring=2F81F7&fire=2F81F7&currStreakLabel=58A6FF`}
                    alt="GitHub Commit Streak"
                    referrerPolicy="no-referrer"
                    onError={() => setStreakImgFailed(true)}
                    className="w-full h-auto max-w-[440px]"
                  />
                ) : (
                  <div className={`w-full p-4 border ${borderCol} text-center font-mono text-xs ${mutedText}`}>
                    GitHub Streak Telemetry · @{config.githubUsername} · Active Daily Velocity
                  </div>
                )}
              </div>
              <div className={`col-span-1 md:col-span-2 p-4 border-t ${borderCol} flex justify-center`}>
                <img
                  src="/metrics.isocalendar.svg"
                  alt="Isometric Commit Velocity Calendar"
                  className="w-full max-w-[720px] h-auto"
                />
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <div className={`pt-6 border-t ${borderCol} text-center text-xs ${mutedText} font-mono`}>
          <strong>{config.name}</strong> · {config.education} ·{' '}
          <a href={`mailto:${config.email}`} className={`${linkCol} hover:underline`}>
            {config.email}
          </a>{' '}
          ·{' '}
          <a
            href={config.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkCol} hover:underline`}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};
