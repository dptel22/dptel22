# Dhruv Patel

ML & AI Systems Engineer (`B.Tech CSE AI/ML '28`, Bengaluru) — building **LLM post-training & eval pipelines**, **causal/RAG agent backends**, and **leakage-audited vision systems**.  
I optimize for **reproducible verification, catching data/model failure modes early, and shipping working artifacts** over demo hype.

[Hugging Face (`soapyyapps`)](https://huggingface.co/soapyyapps) · [Portfolio](https://dptel05.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/dhruv-patel-949946261/) · [Email](mailto:dhruvpt933@gmail.com)

---

## Flagship Work

### [CircuitKavach-Aya (`lexsi-lab-track2`)](https://github.com/dptel22/lexsi-lab-track2)
Safety circuit discovery and surgical repair across four 3.35B `CohereLabs/tiny-aya` models (`fire`, `global`, `water`, `earth`) on romanized code-mixed cyberattack prompts (`hi_en`, `gu_en`, `kn_en`).
- **Trade-off & result:** Instead of full-model fine-tuning, isolated **4 of 72 submodules** (`2.55%` of parameters) via EAP-IG + LoRA SafeTune (`97.45%` of weights bit-identical), raising held-out refusal from `40.0%–53.5%` to **`94.5%–99.0%`** with **`0.0%`** benign over-refusal across 400 pairs.
- **Verification & limits:** Backed by [HF Models](https://huggingface.co/collections/soapyyapps/circuitkavach-aya-surgical-safety-repair-models-and-adapters-6af9a5f97e17226835ac6f71), [Datasets](https://huggingface.co/collections/soapyyapps/circuitkavach-aya-datasets-circuits-and-auditkit-logs-6af9a5fb037f3d7eaf674f49), a [ZeroGPU Space](https://huggingface.co/spaces/soapyyapps/circuit-kavach-aya), 7 synthetic CPU test modules, and manual inspection of all 27 residual misses; `vendor/` dependencies are gitignored and still need clean packaging for one-command fresh installs.

### [Rootline (`CausalTwin`)](https://github.com/dptel22/Rootline)
Causal root-cause discovery, counterfactual recourse, and session-isolated RAG/agent backend ([Live App](https://root-line.up.railway.app/)).
- **Trade-off & result:** Rather than trusting correlation alarms, combines `PCMCI` + Bartlett $N_{\text{eff}}$ tests, exogenous-noise Shapley attribution, DT-CBF recourse, a `32.7 KB` ONNX `CausalTCN` (`0.7482` PR-AUC on `SKAB`), and session-scoped retrieval (`1.00` MRR@3, `0.0%` cross-tenant leak across 32 golden queries).
- **Verification & limits:** Covered by 16 Python `pytest`, 2 Node, and 7 Vitest suites; known debt includes a `3.1k`-line `server/ragAndAgent.ts` file, duplicated Python/TS engine paths, and QLoRA evaluation limited to 50 synthetic cases.

### [RoBoat](https://github.com/dptel22/Roboat)
Leakage-audited marine object detection & tiling pipeline (`litter`, `water hyacinth`) across `FML`, `TUD-GV`, `Hagenbeek`, and `Saigon` for edge deployment.
- **Data fix & result:** Caught **`74.4%` CLIP near-duplicate leakage** in the upstream `FML` split (`scripts/audit_splits.py`), rebuilt deterministic group splits (`0.8%` pHash near-duplicates), and tiled `640×640` aerial crops (`Saigon` median box `4.9 px → 39.8 px`, `16/16` dataset checks in `scripts/verify_dataset.py`).
- **Verification & limits:** Ships ONNX export and 1,024-image INT8 calibration prep for `Hailo-8` targets (`deploy/export_onnx.py`); covers dataset/training/export pipelines rather than onboard USV firmware.

---

## Stack & Current Focus
- **Stack:** Python, PyTorch, Hugging Face (`transformers`, `PEFT`, `TRL`, `Unsloth`), FastAPI, TypeScript/React, DuckDB/SQLite, Docker, ONNX.
- **Focus:** Jan–Apr remote AI/ML engineering internships (LLM evals/post-training, agent backends, or data-centric CV); simplifying monoliths and fixing reproducibility across core repos.
