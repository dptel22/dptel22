export type BadgeStyle = 'flat-square' | 'flat' | 'for-the-badge';

export interface SystemProject {
  id: string;
  index: string;
  name: string;
  shortName: string;
  subtitle: string;
  repoUrl?: string;
  recognition?: string;
  domain: string;
  coreArchitecture: string;
  runtimeStack: string;
  empiricalMetrics: string;
  objective: string;
  asciiPipeline: string;
  specs: {
    label: string;
    detail: string;
  }[];
  keyBenchmarks: {
    metric: string;
    value: string;
    context: string;
  }[];
}

export interface StackCategory {
  domain: string;
  appliedContext: string;
  badges: {
    label: string;
    slug: string;
    color: string;
    logo?: string;
    logoColor?: string;
  }[];
}

export interface ResearchTrackItem {
  track: string;
  scope: string;
}

export interface ReadmeConfig {
  name: string;
  headline: string;
  location: string;
  origin: string;
  education: string;
  email: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUsername: string;
  statusLabel: string;
  badgeStyle: BadgeStyle;
  showTypingHeader: boolean;
  showArchitectureDiagram: boolean;
  showBenchmarkTable: boolean;
  showSystemDeepDives: boolean;
  showResearchTrack: boolean;
  showSvgTelemetry: boolean;
  projects: SystemProject[];
  stackCategories: StackCategory[];
  researchTracks: ResearchTrackItem[];
}

export const INITIAL_README_CONFIG: ReadmeConfig = {
  name: 'DHRUV PATEL',
  headline:
    'Applied AI/ML & Computer Vision Engineer — End-to-End Model Training, Edge Quantization & Production MLOps',
  location: 'Bengaluru, IN',
  origin: 'Originally from Nairobi, KE',
  education: "B.Tech CSE (AI/ML) @ Jain University ('28)",
  email: 'dhruvpt933@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dhruv-patel-949946261/',
  linkedinHandle: 'dhruv-patel',
  githubUsername: 'dptel22',
  statusLabel: 'OPEN_TO_AI/ML_INTERNSHIPS',
  badgeStyle: 'flat-square',
  showTypingHeader: true,
  showArchitectureDiagram: true,
  showBenchmarkTable: true,
  showSystemDeepDives: true,
  showResearchTrack: true,
  showSvgTelemetry: true,
  projects: [
    {
      id: 'aria',
      index: '03.1',
      name: 'A.R.I.A — Autonomous Road Infrastructure Auditor',
      shortName: 'A.R.I.A',
      subtitle: 'Automated Civic Defect Detection, Severity Grading & Statutory Notice Engine',
      repoUrl: 'https://github.com/dptel22/A.R.I.A',
      domain: 'Civic Computer Vision',
      coreArchitecture: 'Fine-tuned YOLOv11n + 4-Class Severity Classifier',
      runtimeStack: 'FastAPI · SQLite Geospatial · Streamlit · PDF Engine',
      empiricalMetrics: 'End-to-end detection (LOW to CRITICAL) + automated enforcement notices',
      objective:
        'Automate municipal road defect auditing by replacing manual visual inspections with a deterministic computer vision pipeline that localizes distress, grades structural severity, logs geospatial coordinates, and dispatches statutory enforcement documentation.',
      asciiPipeline: `[Roadway Video / Frame Stream] ──► [Fine-Tuned YOLOv11n Detector] ──► [4-Class Severity Head: LOW..CRITICAL]
                                                                                   │
[Streamlit Audit Console] ◄── [Automated PDF Notice Generator] ◄── [SQLite Geospatial Ledger + FastAPI]`,
      specs: [
        {
          label: 'Vision Pipeline',
          detail:
            'Fine-tuned YOLOv11n architecture coupled with a 4-tier severity grading pipeline (LOW -> MODERATE -> HIGH -> CRITICAL) for surface degradation assessment.',
        },
        {
          label: 'Backend & Geospatial Storage',
          detail:
            'Asynchronous FastAPI inference endpoints writing defect bounding boxes, severity scores, and GPS metadata into a structured SQLite geospatial database.',
        },
        {
          label: 'Automated Enforcement',
          detail:
            'Integrated document generation engine that compiles verified high-severity detections into standardized PDF enforcement notices alongside an interactive Streamlit operational dashboard.',
        },
      ],
      keyBenchmarks: [
        { metric: 'Backbone Detector', value: 'YOLOv11n', context: 'Fine-tuned road defect localization' },
        { metric: 'Severity Taxonomy', value: '4 Classes', context: 'LOW / MODERATE / HIGH / CRITICAL' },
        { metric: 'Serving Layer', value: 'FastAPI + SQLite', context: 'Geospatial persistence & PDF output' },
      ],
    },
    {
      id: 'vitasakhi',
      index: '03.2',
      name: 'VitaSakhi / MaternalGuard — Clinical Maternal Health Risk Screener',
      shortName: 'VitaSakhi / MaternalGuard',
      subtitle: 'High-Sensitivity Maternal Triage with Auditable SHAP Feature Attribution',
      repoUrl: 'https://github.com/dptel22/Byte.exe-Devcraft',
      recognition: '3rd Place Winner, DevCraft Hackathon (Scored 99/100 in Technical Prelims)',
      domain: 'Clinical Risk Screening',
      coreArchitecture: 'XGBoost Classifier + SHAP Attribution',
      runtimeStack: 'Python · scikit-learn · SHAP · FastAPI',
      empiricalMetrics: '0.947 ROC-AUC · 96.4% High-Risk Recall · 99/100 Prelims · 3rd Place, DevCraft',
      objective:
        'Deliver high-sensitivity maternal health risk stratification with transparent, clinician-auditable feature attributions to minimize false negatives in high-risk patient cohorts.',
      asciiPipeline: `[Clinical Vitals & History] ──► [Feature Normalization & Imputation] ──► [Tuned XGBoost Risk Estimator]
                                                                                   │
    [Clinician Triage View] ◄── [SHAP Local & Global Force Attribution] ◄──────────┴──► [AUC: 0.947 | Recall: 96.4%]`,
      specs: [
        {
          label: 'Predictive Performance',
          detail:
            'Achieved an ROC-AUC of 0.947 and 96.4% recall on high-risk cases, prioritizing sensitivity so critical maternal complications are not missed during frontline triage.',
        },
        {
          label: 'Model Explainability',
          detail:
            'Embedded SHAP (SHapley Additive exPlanations) tree explainers to decompose every individual risk prediction into exact physiological risk drivers rather than opaque black-box probabilities.',
        },
      ],
      keyBenchmarks: [
        { metric: 'ROC-AUC Score', value: '0.947', context: 'Multi-class maternal risk discrimination' },
        { metric: 'High-Risk Recall', value: '96.4%', context: 'Minimized false-negative clinical triage' },
        { metric: 'Prelims Evaluation', value: '99 / 100', context: '3rd Place Finish at DevCraft Hackathon' },
      ],
    },
    {
      id: 'resolve',
      index: '03.3',
      name: 'Resolve — Self-Healing Kubernetes Platform',
      shortName: 'Resolve',
      subtitle: 'Unsupervised Prometheus Telemetry Anomaly Isolation & Closed-Loop K8s Remediation',
      repoUrl: 'https://github.com/dptel22/Resolve-MIT-hackthon',
      recognition: 'Built at MIT-BLR Hackathon',
      domain: 'AIOps / Kubernetes Reliability',
      coreArchitecture: 'Isolation Forest + Rolling Z-Score Ensemble',
      runtimeStack: 'Kubernetes · Prometheus · Docker · Python',
      empiricalMetrics: 'Real-time telemetry anomaly isolation + automated cluster remediation (MIT-BLR Hackathon)',
      objective:
        'Eliminate manual on-call intervention for recurring cluster degradation by coupling live telemetry anomaly detection directly to Kubernetes control-plane remediation workflows.',
      asciiPipeline: `[Prometheus Time-Series Scrape] ──► [Sliding Window Feature Buffer] ──► [Isolation Forest + Z-Score Gate]
                                                                                   │
     [Post-Incident Audit Log] ◄── [K8s API Controller: Restart / Scale] ◄─────────┴── (Anomaly Confirmed)`,
      specs: [
        {
          label: 'Hybrid Anomaly Detection',
          detail:
            'Combines non-parametric Isolation Forest modeling with rolling Z-score statistical spike detection across multi-dimensional Prometheus pod and node metrics.',
        },
        {
          label: 'Closed-Loop Remediation',
          detail:
            'Automatically executes bounded Kubernetes control actions (pod cycling, replica scaling, resource quarantine) upon consensus anomaly triggers.',
        },
      ],
      keyBenchmarks: [
        { metric: 'Detection Ensemble', value: 'IsoForest + Z-Score', context: 'Dual unsupervised anomaly gate' },
        { metric: 'Telemetry Source', value: 'Prometheus Live', context: 'Multi-metric pod & node streams' },
        { metric: 'Control Loop', value: 'Automated K8s API', context: 'Zero-touch pod & replica healing' },
      ],
    },
    {
      id: 'roboat',
      index: '03.4',
      name: 'RoBoat — Autonomous Waste-Collection Catamaran',
      shortName: 'RoBoat',
      subtitle: 'Embedded Marine Debris Perception on Raspberry Pi 5 + Hailo-8L NPU',
      recognition: 'Funded via Government Innovation Grant',
      domain: 'Autonomous Marine Robotics',
      coreArchitecture: 'YOLOv11n trained on TACO & FloW datasets',
      runtimeStack: 'Raspberry Pi 5 · Hailo-8L NPU · OpenCV · Roboflow',
      empiricalMetrics: 'Backed by Government Innovation Grant for autonomous surface waste collection',
      objective:
        'Enable real-time floating debris perception on a power-constrained autonomous catamaran hull without relying on cloud connectivity.',
      asciiPipeline: `[Onboard Marine Camera] ──► [OpenCV Frame Preprocessor] ──► [Raspberry Pi 5 + Hailo-8L AI Accelerator]
                                                                                   │
    [Catamaran Thruster / Waypoint Control] ◄── [Bounding Box Bearing & Range] ◄───┴── [YOLOv11n @ TACO/FloW]`,
      specs: [
        {
          label: 'Embedded Edge Architecture',
          detail:
            'Designed for onboard execution on a Raspberry Pi 5 paired with a Hailo-8L NPU, offloading neural network tensor operations from the host CPU.',
        },
        {
          label: 'Dataset & Model Adaptation',
          detail:
            'Training and calibrating YOLOv11n across the TACO (Trash Annotations in Context) and FloW (Floating Waste) datasets to handle water surface specular reflections, wave occlusion, and small-object profiles.',
        },
      ],
      keyBenchmarks: [
        { metric: 'Edge Compute', value: 'RPi 5 + Hailo-8L', context: '13 TOPS dedicated NPU acceleration' },
        { metric: 'Training Corpora', value: 'TACO + FloW', context: 'Floating & submerged waste benchmarks' },
        { metric: 'Project Backing', value: 'Gov. Grant', context: 'Funded autonomous robotics R&D' },
      ],
    },
  ],
  stackCategories: [
    {
      domain: 'Machine Learning & Computer Vision',
      appliedContext:
        'Object detection, severity classification, gradient-boosted tabular modeling, SHAP explainability, and dataset curation.',
      badges: [
        { label: 'Python', slug: 'Python', color: '3776AB', logo: 'python', logoColor: 'white' },
        { label: 'PyTorch', slug: 'PyTorch', color: 'EE4C2C', logo: 'pytorch', logoColor: 'white' },
        { label: 'YOLOv11', slug: 'YOLOv11', color: '111F68' },
        { label: 'OpenCV', slug: 'OpenCV', color: '5C3EE8', logo: 'opencv', logoColor: 'white' },
        { label: 'scikit-learn', slug: 'scikit--learn', color: 'F7931E', logo: 'scikitlearn', logoColor: 'white' },
        { label: 'XGBoost', slug: 'XGBoost', color: '006ACC' },
        { label: 'LangChain', slug: 'LangChain', color: '1C3C3C' },
        { label: 'Roboflow', slug: 'Roboflow', color: '6706CE' },
      ],
    },
    {
      domain: 'Edge AI, MLOps & Infrastructure',
      appliedContext:
        'Containerized model serving, self-healing cluster automation, Prometheus telemetry, and embedded NPU inference.',
      badges: [
        { label: 'Docker', slug: 'Docker', color: '2496ED', logo: 'docker', logoColor: 'white' },
        { label: 'Kubernetes', slug: 'Kubernetes', color: '326CE5', logo: 'kubernetes', logoColor: 'white' },
        { label: 'Google Cloud', slug: 'Google_Cloud', color: '4285F4', logo: 'googlecloud', logoColor: 'white' },
        { label: 'Raspberry Pi 5', slug: 'Raspberry_Pi_5', color: 'A22846', logo: 'raspberrypi', logoColor: 'white' },
        { label: 'Hailo-8L NPU', slug: 'Hailo--8L_NPU', color: '0052CC' },
        { label: 'Git', slug: 'Git', color: 'F05032', logo: 'git', logoColor: 'white' },
      ],
    },
    {
      domain: 'Backend, APIs & Interfaces',
      appliedContext:
        'RESTful async model endpoints, geospatial persistence, automated PDF reporting, and operator consoles.',
      badges: [
        { label: 'FastAPI', slug: 'FastAPI', color: '009688', logo: 'fastapi', logoColor: 'white' },
        { label: 'Streamlit', slug: 'Streamlit', color: 'FF4B4B', logo: 'streamlit', logoColor: 'white' },
        { label: 'React', slug: 'React', color: '61DAFB', logo: 'react', logoColor: 'black' },
        { label: 'Vite', slug: 'Vite', color: '646CFF', logo: 'vite', logoColor: 'white' },
        { label: 'SQLite', slug: 'SQLite', color: '003B57', logo: 'sqlite', logoColor: 'white' },
      ],
    },
    {
      domain: 'Data Engineering & Scientific Stack',
      appliedContext:
        'Time-series windowing, feature engineering, statistical thresholding, and model calibration diagnostics.',
      badges: [
        { label: 'NumPy', slug: 'NumPy', color: '013243', logo: 'numpy', logoColor: 'white' },
        { label: 'Pandas', slug: 'Pandas', color: '150458', logo: 'pandas', logoColor: 'white' },
        { label: 'Matplotlib', slug: 'Matplotlib', color: '11557C' },
        { label: 'SHAP', slug: 'SHAP', color: '0B3D91' },
      ],
    },
  ],
  researchTracks: [
    {
      track: 'Deep Learning from First Principles',
      scope:
        'Implementing core neural network primitives, backpropagation, and optimization mechanics from scratch in NumPy/PyTorch prior to high-level abstraction layers.',
    },
    {
      track: 'Embedded Edge NPU Acceleration',
      scope:
        'Post-training quantization, compilation, and thermal/latency profiling of YOLOv11n vision pipelines on Raspberry Pi 5 + Hailo-8L for marine robotics (RoBoat).',
    },
    {
      track: 'Production MLOps Systems',
      scope:
        'Automated model evaluation gates, telemetry drift detection, and reproducible training-to-deployment workflows across containerized Linux environments.',
    },
  ],
};

export const MASTER_ARCHITECTURE_ASCII = `┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                         END-TO-END APPLIED ML & INFERENCE ARCHITECTURE                           │
├──────────────────────┬────────────────────────┬─────────────────────────┬────────────────────────┤
│ 1. DATA & TELEMETRY  │ 2. MODEL OPTIMIZATION  │ 3. EXPLAINABILITY & IR  │ 4. PRODUCTION RUNTIME  │
├──────────────────────┼────────────────────────┼─────────────────────────┼────────────────────────┤
│ - Roboflow Curation  │ - YOLOv11 Fine-Tuning  │ - SHAP Attribution      │ - FastAPI Async Server │
│ - TACO / FloW Vision │ - PyTorch Custom Loops │ - Multi-Class Severity  │ - RPi 5 + Hailo-8L NPU │
│ - Prometheus Metrics │ - XGBoost + Optuna     │ - Z-Score + IsoForest   │ - K8s Auto-Remediation │
│ - Geospatial SQLite  │ - Classical ML / First │   Threshold Calibration │ - Automated Statutory  │
│   & Clinical Cohorts │   Principles Autograd  │ - Edge NPU Compilation  │   PDF & Alert Dispatch │
└──────────────────────┴────────────────────────┴─────────────────────────┴────────────────────────┘`;

export function compileReadmeMarkdown(config: ReadmeConfig): string {
  const style = config.badgeStyle;
  const emailEncoded = encodeURIComponent(config.email);

  const typingBlock = config.showTypingHeader
    ? `\n<p align="center">\n  <img src="https://readme-typing-svg.demolab.com/?lines=End-to-End+Applied+ML+Systems+Engineering;Real-Time+Computer+Vision+%26+Edge+NPU+Inference;Self-Healing+Kubernetes+Telemetry+%26+MLOps;High-Recall+Clinical+Risk+Modeling+(XGBoost+%2B+SHAP)&font=JetBrains+Mono&center=true&width=620&height=42&color=2F81F7&vCenter=true&size=16&pause=1200" alt="Engineering Focus" />\n</p>\n`
    : '';

  const archDiagramBlock = config.showArchitectureDiagram
    ? `\n\`\`\`text\n${MASTER_ARCHITECTURE_ASCII}\n\`\`\`\n`
    : '';

  const benchmarkRows = config.projects
    .map((p) => {
      const titleCell = p.repoUrl
        ? `<a href="${p.repoUrl}"><strong>${p.shortName}</strong></a>`
        : `<strong>${p.shortName}</strong>`;
      return `    <tr>
      <td>${titleCell}</td>
      <td>${p.domain}</td>
      <td>${p.coreArchitecture}</td>
      <td>${p.runtimeStack}</td>
      <td>${p.empiricalMetrics}</td>
    </tr>`;
    })
    .join('\n');

  const benchmarkSection = config.showBenchmarkTable
    ? `\n---\n\n## 02. Quantitative Model & System Benchmarks\n\n<table>\n  <thead>\n    <tr>\n      <th align="left">System</th>\n      <th align="left">Domain</th>\n      <th align="left">Core Architecture</th>\n      <th align="left">Runtime & Target Stack</th>\n      <th align="left">Empirical Metrics & Recognition</th>\n    </tr>\n  </thead>\n  <tbody>\n${benchmarkRows}\n  </tbody>\n</table>\n`
    : '';

  const deepDivesSection = config.showSystemDeepDives
    ? `\n---\n\n## 03. Featured Engineering Systems — Architectural Specifications\n\n` +
      config.projects
        .map((p) => {
          const heading = p.repoUrl ? `### ${p.index} [${p.name}](${p.repoUrl})` : `### ${p.index} ${p.name}`;
          const recognitionLine = p.recognition ? `\n**Recognition:** *${p.recognition}*\n` : '';
          const specsList = p.specs.map((s) => `- **${s.label}:** ${s.detail}`).join('\n');
          return `${heading}\n${recognitionLine}\n**Objective:** ${p.objective}\n\n\`\`\`text\n${p.asciiPipeline}\n\`\`\`\n\n${specsList}`;
        })
        .join('\n\n---\n\n') +
      '\n'
    : '';

  const stackRows = config.stackCategories
    .map((cat) => {
      const badgesHtml = cat.badges
        .map((b) => {
          const logoParams = b.logo ? `&logo=${b.logo}&logoColor=${b.logoColor || 'white'}` : '';
          return `        <img src="https://img.shields.io/badge/${b.slug}-${b.color}?style=${style}${logoParams}" alt="${b.label}" />`;
        })
        .join('\n');
      return `    <tr>
      <td><strong>${cat.domain}</strong></td>
      <td>
${badgesHtml}
      </td>
      <td>${cat.appliedContext}</td>
    </tr>`;
    })
    .join('\n');

  const researchSection = config.showResearchTrack
    ? `\n---\n\n## 05. Active Research & Engineering Track (2026)\n\n<table>\n  <thead>\n    <tr>\n      <th align="left" width="28%">Focus Track</th>\n      <th align="left" width="72%">Technical Scope & Implementation Milestones</th>\n    </tr>\n  </thead>\n  <tbody>\n` +
      config.researchTracks
        .map(
          (r) => `    <tr>
      <td><strong>${r.track}</strong></td>
      <td>${r.scope}</td>
    </tr>`
        )
        .join('\n') +
      `\n  </tbody>\n</table>\n`
    : '';

  const telemetrySection = config.showSvgTelemetry
    ? `\n---\n\n## 06. Repository Telemetry & Commit Consistency\n\n<table width="100%">\n  <tr>\n    <td width="50%" valign="top" align="center">\n      <img src="https://raw.githubusercontent.com/${config.githubUsername}/${config.githubUsername}/main/metrics.stats.svg" alt="GitHub Repository & Commit Telemetry" width="100%" />\n    </td>\n    <td width="50%" valign="top" align="center">\n      <img src="https://raw.githubusercontent.com/${config.githubUsername}/${config.githubUsername}/main/metrics.languages.svg" alt="Language Distribution" width="100%" />\n      <br/><br/>\n      <img src="https://streak-stats.demolab.com/?user=${config.githubUsername}&theme=tokyonight&hide_border=true&background=0D1117&ring=2F81F7&fire=2F81F7&currStreakLabel=58A6FF" alt="GitHub Commit Streak" width="100%" />\n    </td>\n  </tr>\n  <tr>\n    <td colspan="2" align="center">\n      <img src="https://raw.githubusercontent.com/${config.githubUsername}/${config.githubUsername}/main/metrics.isocalendar.svg" alt="Isometric Commit Velocity Calendar" width="85%" />\n    </td>\n  </tr>\n</table>\n`
    : '';

  return `<div align="center">

# ${config.name}

**${config.headline}**

\`${config.location}\` · \`${config.origin}\` · \`${config.education}\`
${typingBlock}
<p align="center">
  <a href="mailto:${config.email}"><img src="https://img.shields.io/badge/EMAIL-${emailEncoded}-161B22?style=${style}&logo=gmail&logoColor=EA4335&labelColor=0D1117" alt="Email" /></a>
  <a href="${config.linkedinUrl}"><img src="https://img.shields.io/badge/LINKEDIN-${config.linkedinHandle.replace(/-/g, '--')}-161B22?style=${style}&logo=linkedin&logoColor=0A66C2&labelColor=0D1117" alt="LinkedIn" /></a>
  <a href="https://github.com/${config.githubUsername}"><img src="https://img.shields.io/badge/STATUS-${encodeURIComponent(config.statusLabel)}-161B22?style=${style}&labelColor=0D1117&color=238636" alt="Internship Status" /></a>
  <img src="https://komarev.com/ghpvc/?username=${config.githubUsername}&label=PROFILE+VIEWS&color=2F81F7&style=${style}" alt="Profile Views" />
</p>

</div>

---

## 01. Systems Engineering Profile & End-to-End ML Workflow

I design, train, and deploy applied machine learning systems with a focus on **computer vision**, **embedded edge inference**, and **automated infrastructure reliability**. Rather than stopping at isolated notebook experiments, my work covers the full lifecycle from dataset curation and model optimization to containerized API serving and hardware-accelerated edge execution.
${archDiagramBlock}
<table>
  <thead>
    <tr>
      <th align="left" width="26%">Engineering Pillar</th>
      <th align="left" width="74%">Production Scope & Implementation Focus</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Computer Vision & Edge AI</strong></td>
      <td>Real-time object detection and multi-class severity grading using <code>YOLOv11n</code> and <code>OpenCV</code>, deployed across cloud endpoints and embedded <code>Raspberry Pi 5 + Hailo-8L</code> hardware.</td>
    </tr>
    <tr>
      <td><strong>MLOps & Self-Healing Infra</strong></td>
      <td>Unsupervised telemetry anomaly detection on live <code>Prometheus</code> time-series streams using <code>Isolation Forest</code> and statistical thresholding to trigger automated <code>Kubernetes</code> remediation.</td>
    </tr>
    <tr>
      <td><strong>Tabular ML & Explainability</strong></td>
      <td>High-sensitivity clinical risk stratification with <code>XGBoost</code>, <code>scikit-learn</code>, and <code>SHAP</code> feature attribution tuned for recall-critical screening environments.</td>
    </tr>
    <tr>
      <td><strong>Inference APIs & Tooling</strong></td>
      <td>Low-latency model serving with <code>FastAPI</code>, geospatial state persistence via <code>SQLite</code>, containerized <code>Docker</code> runtimes, and operational inspection dashboards in <code>React</code> and <code>Streamlit</code>.</td>
    </tr>
  </tbody>
</table>
${benchmarkSection}${deepDivesSection}
---

## 04. Technical Stack & Production Tooling

<table>
  <thead>
    <tr>
      <th align="left" width="24%">Domain</th>
      <th align="left" width="44%">Technologies & Frameworks</th>
      <th align="left" width="32%">Applied Engineering Context</th>
    </tr>
  </thead>
  <tbody>
${stackRows}
  </tbody>
</table>
${researchSection}${telemetrySection}
---

<div align="center">

**${config.name}** · ${config.education} · [${config.email}](mailto:${config.email}) · [LinkedIn](${config.linkedinUrl})

</div>
`;
}

export const METRICS_WORKFLOW_YAML = `name: Generate profile metrics

on:
  schedule:
    - cron: "0 0 * * *"   # daily at midnight UTC
  workflow_dispatch:        # manual trigger from the Actions tab
  push:
    branches:
      - main
    paths:
      - ".github/workflows/metrics.yml"

jobs:
  isocalendar:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: lowlighter/metrics@latest
        with:
          filename: metrics.isocalendar.svg
          token: \${{ secrets.METRICS_TOKEN }}
          base: ""
          config_timezone: Asia/Kolkata
          plugin_isocalendar: yes
          plugin_isocalendar_duration: half-year

  stats:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: lowlighter/metrics@latest
        with:
          filename: metrics.stats.svg
          token: \${{ secrets.METRICS_TOKEN }}
          base: header, activity, community, repositories, metadata
          config_timezone: Asia/Kolkata
          plugin_lines: yes
          plugin_followup: yes
          plugin_followup_sections: repositories

  languages:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: lowlighter/metrics@latest
        with:
          filename: metrics.languages.svg
          token: \${{ secrets.METRICS_TOKEN }}
          base: ""
          config_timezone: Asia/Kolkata
          plugin_languages: yes
          plugin_languages_analysis_timeout: 15
          plugin_languages_threshold: 2%
          plugin_languages_limit: 8
          plugin_languages_sections: most-used, recently-used
          plugin_languages_details: bytes-size, percentage
`;
