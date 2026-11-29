import { useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

/* ==========================================================================
   Compact Preview Strips (rendered inside <button> on collapsed paper rows;
   uses phrasing-only HTML: <span> and <svg> for valid accessibility).
   ========================================================================== */

const PreviewFlow = ({
  steps,
  highlightIndex,
}: {
  steps: readonly string[];
  highlightIndex: number;
}) => (
  <span className="pub-prev-flow" aria-hidden="true">
    {steps.map((step, i) => (
      <span key={step} className="pub-prev-flow-unit">
        {i > 0 && <ArrowRight className="pub-prev-arrow" size={11} />}
        <span
          className={`pub-prev-node ${i === highlightIndex ? "is-accent" : ""}`}
        >
          {step}
        </span>
      </span>
    ))}
  </span>
);

const PreviewMiniBar = ({
  label,
  basePct,
  oursPct,
  valueText,
  deltaText,
}: {
  label: string;
  basePct?: number;
  oursPct: number;
  valueText: string;
  deltaText?: string;
}) => (
  <span className="pub-prev-metric">
    <span className="pub-prev-metric-top">
      <span className="pub-prev-metric-label">{label}</span>
      <span className="pub-prev-metric-val">
        {valueText}
        {deltaText && <span className="pub-prev-delta"> {deltaText}</span>}
      </span>
    </span>
    <span className="pub-prev-track">
      {typeof basePct === "number" && (
        <span
          className="pub-prev-bar pub-prev-bar--base"
          style={{ width: `${basePct}%` }}
        />
      )}
      <span
        className="pub-prev-bar pub-prev-bar--ours"
        style={{ width: `${oursPct}%` }}
      />
    </span>
  </span>
);

const PreviewMiniShift = ({
  label,
  before,
  after,
  deltaText,
  scaleMax = 70,
}: {
  label: string;
  before: number;
  after: number;
  deltaText: string;
  scaleMax?: number;
}) => {
  const bPct = (before / scaleMax) * 100;
  const aPct = (after / scaleMax) * 100;
  const left = Math.min(bPct, aPct);
  const span = Math.abs(aPct - bPct);
  return (
    <span className="pub-prev-metric">
      <span className="pub-prev-metric-top">
        <span className="pub-prev-metric-label">{label}</span>
        <span className="pub-prev-metric-val">
          {before.toFixed(before % 1 === 0 ? 1 : 2)}% → {after.toFixed(after % 1 === 0 ? 1 : 2)}%
          <span className="pub-prev-delta"> ({deltaText})</span>
        </span>
      </span>
      <span className="pub-prev-dumbbell">
        <span
          className="pub-prev-dumbbell-span"
          style={{ left: `${left}%`, width: `${span}%` }}
        />
        <span
          className="pub-prev-dot pub-prev-dot--base"
          style={{ left: `${bPct}%` }}
        />
        <span
          className="pub-prev-dot pub-prev-dot--ours"
          style={{ left: `${aPct}%` }}
        />
      </span>
    </span>
  );
};

export const PublicationPreview = ({ paperId }: { paperId: string }) => {
  let content: ReactNode = null;

  if (paperId === "pub-hclt-2026-1") {
    content = (
      <span className="pub-prev-grid">
        <span className="pub-prev-col">
          <span className="pub-prev-kicker">Method · Unified VLM + Post-Training</span>
          <PreviewFlow
            steps={["50k One-DM", "Qwen3-VL-8B", "PRM-GRPO"]}
            highlightIndex={2}
          />
          <span className="pub-prev-caption">
            77,813 error annotations · SFT vs. PRM-GRPO
          </span>
        </span>
        <span className="pub-prev-col pub-prev-bars">
          <PreviewMiniBar
            label="Corrected-Sentence EM"
            basePct={52.28}
            oursPct={62.15}
            valueText="62.15%"
            deltaText="+9.87 pp"
          />
          <PreviewMiniBar
            label="Edit F0.5"
            basePct={(39.61 / 60) * 100}
            oursPct={(43.66 / 60) * 100}
            valueText="43.66"
            deltaText="+4.05 pt"
          />
        </span>
      </span>
    );
  } else if (paperId === "pub-kiise-2026") {
    content = (
      <span className="pub-prev-grid">
        <span className="pub-prev-col">
          <span className="pub-prev-kicker">5-Stage Multimodal RAG Pipeline</span>
          <PreviewFlow
            steps={["Index", "DVS", "Dual-Query", "Rerank", "Validate"]}
            highlightIndex={1}
          />
          <span className="pub-prev-caption">
            5 languages · 353 pages · 500 QA (50 unanswerable)
          </span>
        </span>
        <span className="pub-prev-col pub-prev-bars">
          <PreviewMiniBar
            label="Answer Correctness"
            oursPct={(10.46 / 15) * 100}
            valueText="+10.46 pp"
            deltaText="vs. Hybrid RAG"
          />
          <PreviewMiniBar
            label="Answer Relevance"
            oursPct={(12.15 / 15) * 100}
            valueText="+12.15 pp"
          />
          <PreviewMiniBar
            label="Faithfulness"
            oursPct={(11.65 / 15) * 100}
            valueText="+11.65 pp"
          />
        </span>
      </span>
    );
  } else if (paperId === "pub-hclt-2025") {
    content = (
      <span className="pub-prev-grid">
        <span className="pub-prev-col">
          <span className="pub-prev-kicker">Dataset &amp; QLoRA Pipeline</span>
          <PreviewFlow
            steps={["4 Domains", "Traceable JSON", "6k KO·EN·UZ", "QLoRA"]}
            highlightIndex={2}
          />
          <span className="pub-prev-caption">
            275 OOD safety cases · 4 Qwen/Llama models improved
          </span>
        </span>
        <span className="pub-prev-col pub-prev-bars">
          <PreviewMiniBar
            label="BERTScore (Llama 3.2-3B)"
            oursPct={91}
            valueText="0.91"
          />
          <PreviewMiniBar
            label="ChrF (Llama 3.2-3B)"
            oursPct={71}
            valueText="0.71"
          />
          <PreviewMiniBar
            label="LLM-as-Judge"
            oursPct={64}
            valueText="0.64"
          />
        </span>
      </span>
    );
  } else if (paperId === "pub-hclt-2026-2") {
    content = (
      <span className="pub-prev-grid">
        <span className="pub-prev-col">
          <span className="pub-prev-kicker">Over-Correction Mitigation · Qwen3.5-4B</span>
          <PreviewFlow
            steps={["60k Synthetic", "40k SFT", "Error-Preserving OCR"]}
            highlightIndex={2}
          />
          <span className="pub-prev-caption">
            Base VLM (gray) vs. 40k SFT (orange)
          </span>
        </span>
        <span className="pub-prev-col pub-prev-bars">
          <PreviewMiniShift
            label={"Error Preservation\u00A0↑"}
            before={41.04}
            after={62.3}
            deltaText="+21.26 pp"
            scaleMax={80}
          />
          <PreviewMiniShift
            label={"Over-Correction\u00A0↓"}
            before={39.78}
            after={22.63}
            deltaText="−17.15 pp"
            scaleMax={80}
          />
        </span>
      </span>
    );
  }

  if (!content) return null;

  return (
    <span className="pub-preview">
      {content}
      <span className="pub-prev-cta" aria-hidden="true">
        <span>Explore interactive figure</span>
        <ChevronDown size={13} />
      </span>
    </span>
  );
};

/* ==========================================================================
   Expanded Interactive Research Figures (one bespoke plate per paper)
   ========================================================================== */

const Hclt2026GecFigure = () => {
  type RegimeKey = "A" | "B" | "C";
  const [regime, setRegime] = useState<RegimeKey>("C");

  const regimes: Record<
    RegimeKey,
    {
      code: string;
      title: string;
      tag: string;
      summary: string;
      cer: string;
      highlightSeries: "base" | "none" | "ours";
    }
  > = {
    A: {
      code: "Regime A",
      title: "Answer-only SFT",
      tag: "Baseline",
      summary: "Predicts errors and corrections in one shot (52.28% EM, 39.61 Edit F0.5).",
      cer: "1.35% CER",
      highlightSeries: "base",
    },
    B: {
      code: "Regime B",
      title: "Stepwise-Verification SFT",
      tag: "Negative finding",
      summary: "Adds SFT verification traces alone — underperformed Regime A at equal scale.",
      cer: "SFT traces alone insufficient",
      highlightSeries: "none",
    },
    C: {
      code: "Regime C",
      title: "PRM-Guided GRPO",
      tag: "Best overall",
      summary: "Adds PRM + GRPO on Qwen3-VL-8B — best overall at 62.15% EM (+9.87 pp) and 43.66 F0.5.",
      cer: "1.38% CER (+0.03 pp)",
      highlightSeries: "ours",
    },
  };

  const active = regimes[regime];

  const rows = [
    {
      label: "Corrected-Sentence Exact Match",
      unit: "%",
      max: 80,
      base: 52.28,
      ours: 62.15,
      delta: "+9.87 pp",
    },
    {
      label: "Edit F0.5 (Error Diagnosis)",
      unit: "",
      max: 60,
      base: 39.61,
      ours: 43.66,
      delta: "+4.05 pt",
    },
    {
      label: "Error-Set Exact Match",
      unit: "%",
      max: 50,
      base: 27.02,
      ours: 28.68,
      delta: "+1.66 pp",
    },
  ];

  return (
    <figure className="pub-figure" aria-label="Interactive figure for HCLT 2026 PRM-GRPO handwriting GEC paper">
      <div className="pub-fig-header">
        <div>
          <span className="pub-fig-kicker">Interactive Method &amp; Results · Qwen3-VL-8B</span>
          <h4 className="pub-fig-title">Shared Transcription Stage → Three Post-Training Regimes</h4>
        </div>
        <div className="pub-fig-legend" aria-hidden="true">
          <span className="pub-legend-item">
            <span className="pub-swatch pub-swatch--base" />
            8B Answer-only SFT (A)
          </span>
          <span className="pub-legend-item">
            <span className="pub-swatch pub-swatch--ours" />
            8B PRM-GRPO (C)
          </span>
        </div>
      </div>

      {/* Shared stages + interactive regime selector */}
      <div className="pub-arch-band">
        <div className="pub-shared-steps">
          <div className="pub-static-node">
            <span className="pub-node-step">Input Corpus</span>
            <span className="pub-node-title">50,000 One-DM Images</span>
            <span className="pub-node-sub">77,813 annotated errors</span>
          </div>
          <ArrowRight className="pub-flow-sep" size={14} aria-hidden="true" />
          <div className="pub-static-node">
            <span className="pub-node-step">Shared Stage</span>
            <span className="pub-node-title">Transcribe &amp; Restore</span>
            <span className="pub-node-sub">Qwen3-VL-4B / 8B-Instruct</span>
          </div>
          <ArrowRight className="pub-flow-sep" size={14} aria-hidden="true" />
          <div
            className="pub-regime-tabs"
            role="tablist"
            aria-label="Compare error-analysis training regimes"
          >
            {(["A", "B", "C"] as const).map((key) => {
              const r = regimes[key];
              const isSelected = regime === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`pub-stage-btn ${isSelected ? "is-active" : ""}`}
                  onClick={() => setRegime(key)}
                >
                  <span className="pub-node-step">
                    {r.code} · {r.tag}
                  </span>
                  <span className="pub-node-title">{r.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pub-stage-detail" role="tabpanel">
          <p className="pub-stage-detail-text">
            <strong>
              {active.code} — {active.title}:
            </strong>{" "}
            {active.summary}
          </p>
          <span className="pub-tradeoff-note">{active.cer}</span>
        </div>
      </div>

      {/* Paired quantitative benchmark chart */}
      <div className="pub-chart-block">
        <div className="pub-chart-heading">
          <span>8B Benchmark Comparison (Synthetic Evaluation Set)</span>
          <span className="pub-chart-sub">Click Regime A / B / C above to inspect each setup</span>
        </div>
        <div className="pub-paired-chart">
          {rows.map((row) => (
            <div key={row.label} className="pub-paired-row">
              <div className="pub-paired-meta">
                <span className="pub-paired-label">{row.label}</span>
                <span className="pub-delta-pill">{row.delta}</span>
              </div>
              <div className="pub-paired-bars">
                <div
                  className={`pub-bar-line ${
                    active.highlightSeries === "base" ? "is-emphasized" : ""
                  } ${active.highlightSeries === "none" ? "is-muted" : ""}`}
                >
                  <span className="pub-bar-tag">A · SFT</span>
                  <div className="pub-bar-track">
                    <div
                      className="pub-bar-fill pub-bar-fill--base"
                      style={{ width: `${(row.base / row.max) * 100}%` }}
                    />
                  </div>
                  <span className="pub-bar-num">
                    {row.base.toFixed(2)}
                    {row.unit}
                  </span>
                </div>
                <div
                  className={`pub-bar-line ${
                    active.highlightSeries === "ours" ? "is-emphasized" : ""
                  } ${active.highlightSeries === "none" ? "is-muted" : ""}`}
                >
                  <span className="pub-bar-tag">C · PRM-GRPO</span>
                  <div className="pub-bar-track">
                    <div
                      className="pub-bar-fill pub-bar-fill--ours"
                      style={{ width: `${(row.ours / row.max) * 100}%` }}
                    />
                  </div>
                  <span className="pub-bar-num pub-bar-num--accent">
                    {row.ours.toFixed(2)}
                    {row.unit}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
};

const Kiise2026RagFigure = () => {
  const stages = [
    {
      num: "01",
      short: "Adaptive Indexing",
      title: "Document-Adaptive Indexing",
      metric: "353 pages → 2,392 chunks",
      detail: "Parses mixed handbook layouts and tables into 2,392 structure-aware chunks.",
    },
    {
      num: "02",
      short: "DVS Structure",
      title: "Document Virtual Structure (DVS)",
      metric: "Validated via ablations",
      detail: "Links parent sections across chunks so retrieval keeps full policy hierarchy.",
    },
    {
      num: "03",
      short: "Dual-Query",
      title: "Dual-Query Hybrid Retrieval",
      metric: "5 languages bridged",
      detail: "Bridges 5 student languages with Korean policy terms via dual-query search.",
    },
    {
      num: "04",
      short: "Reranking",
      title: "Cross-Encoder Reranking",
      metric: "Top-k precision",
      detail: "Re-scores candidate passages so the most relevant clauses reach generation.",
    },
    {
      num: "05",
      short: "Validation",
      title: "Answer Validation",
      metric: "50 / 500 unanswerable",
      detail: "Checks grounding and abstains on unsupported queries (50 unanswerable tests).",
    },
  ] as const;

  const [activeIdx, setActiveIdx] = useState(1);
  const current = stages[activeIdx];

  const gains = [
    { label: "Answer Correctness", value: 10.46, text: "+10.46 pp" },
    { label: "Answer Relevance", value: 12.15, text: "+12.15 pp" },
    { label: "Faithfulness", value: 11.65, text: "+11.65 pp" },
  ];

  return (
    <figure className="pub-figure" aria-label="Interactive figure for KIISE 2026 Multilingual Multimodal RAG paper">
      <div className="pub-fig-header">
        <div>
          <span className="pub-fig-kicker">Interactive 5-Stage Architecture · KIISE Excellent Paper</span>
          <h4 className="pub-fig-title">Document Virtual Structure (DVS) RAG vs. Hybrid RAG Baseline</h4>
        </div>
        <span className="pub-fig-pill">5 languages · 500 QA pairs</span>
      </div>

      {/* Interactive 5-stage pipeline */}
      <div className="pub-arch-band">
        <div
          className="pub-pipeline-row"
          role="tablist"
          aria-label="Inspect each stage of the five-stage RAG architecture"
        >
          {stages.map((st, idx) => (
            <div key={st.num} className="pub-pipeline-slot">
              {idx > 0 && <ArrowRight className="pub-flow-sep" size={13} aria-hidden="true" />}
              <button
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`pub-stage-btn pub-stage-btn--compact ${activeIdx === idx ? "is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="pub-node-step">Stage {st.num}</span>
                <span className="pub-node-title">{st.short}</span>
              </button>
            </div>
          ))}
        </div>

        <div className="pub-stage-detail" role="tabpanel">
          <p className="pub-stage-detail-text">
            <strong>
              Stage {current.num} · {current.title}:
            </strong>{" "}
            {current.detail}
          </p>
          <span className="pub-tradeoff-note">{current.metric}</span>
        </div>
      </div>

      {/* Baseline-anchored gain chart + benchmark split */}
      <div className="pub-chart-split">
        <div className="pub-chart-block">
          <div className="pub-chart-heading">
            <span>Gain Over Hybrid RAG Baseline (pp)</span>
            <span className="pub-chart-sub">0.0 pp = Hybrid RAG baseline</span>
          </div>
          <div className="pub-gain-chart">
            <div className="pub-axis-ticks" aria-hidden="true">
              <span>0</span>
              <span>+5 pp</span>
              <span>+10 pp</span>
              <span>+15 pp</span>
            </div>
            {gains.map((g) => (
              <div key={g.label} className="pub-gain-row">
                <span className="pub-gain-label">{g.label}</span>
                <div className="pub-gain-track">
                  <div
                    className="pub-bar-fill pub-bar-fill--ours"
                    style={{ width: `${(g.value / 15) * 100}%` }}
                  />
                </div>
                <span className="pub-bar-num pub-bar-num--accent">{g.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pub-chart-block">
          <div className="pub-chart-heading">
            <span>5-Language Benchmark Composition</span>
            <span className="pub-chart-sub">353 pages · 2,392 chunks</span>
          </div>
          <div className="pub-stacked-wrap">
            <div className="pub-stacked-bar" role="img" aria-label="500 QA pairs: 450 answerable (90%) and 50 unanswerable (10%)">
              <div className="pub-stacked-seg pub-stacked-seg--main" style={{ width: "90%" }}>
                <span>450 answerable</span>
              </div>
              <div className="pub-stacked-seg pub-stacked-seg--guard" style={{ width: "10%" }} />
            </div>
            <div className="pub-stacked-legend">
              <span className="pub-legend-item">
                <span className="pub-swatch pub-swatch--ours" />
                450 Answerable QA (90%)
              </span>
              <span className="pub-legend-item">
                <span className="pub-swatch pub-swatch--ink" />
                50 Unanswerable / Abstention (10%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};

const Hclt2025DatasetFigure = () => {
  const stages = [
    {
      num: "01",
      short: "4 Domains",
      title: "Source Documents",
      metric: "Finance · Insurance · Daily Life · Regs",
      detail: "Collected official guides across 4 student settlement domains.",
    },
    {
      num: "02",
      short: "Traceable JSON",
      title: "OCR & Manual Verification",
      metric: "Source-traceable schema",
      detail: "Normalized raw docs into source-traceable JSON via OCR and manual review.",
    },
    {
      num: "03",
      short: "6k Synthesis",
      title: "GPT-4o-mini Multi-turn Synthesis",
      metric: "6,000 dialogues · 275 OOD",
      detail: "Generated 6,000 grounded dialogues in KO, EN, and UZ (including 275 OOD safety cases).",
    },
    {
      num: "04",
      short: "QLoRA Tuning",
      title: "QLoRA Fine-Tuning",
      metric: "All 4 Qwen/Llama improved",
      detail: "Fine-tuned 4 Qwen and Llama models with QLoRA; Llama 3.2-3B reached 0.91 BERTScore.",
    },
  ] as const;

  const [activeIdx, setActiveIdx] = useState(2);
  const current = stages[activeIdx];

  const scores = [
    { label: "BERTScore (semantic)", value: 0.91 },
    { label: "ChrF (character fidelity)", value: 0.71 },
    { label: "LLM-as-Judge (overall)", value: 0.64 },
  ];

  return (
    <figure className="pub-figure" aria-label="Interactive figure for HCLT 2025 Multilingual Multi-turn Dataset paper">
      <div className="pub-fig-header">
        <div>
          <span className="pub-fig-kicker">Interactive Corpus Pipeline · HCLT Excellent Paper</span>
          <h4 className="pub-fig-title">Source-Traceable JSON → 6,000 Multilingual Dialogues → QLoRA</h4>
        </div>
        <span className="pub-fig-pill">KO · EN · UZ · pp. 498–503</span>
      </div>

      <div className="pub-arch-band">
        <div
          className="pub-pipeline-row pub-pipeline-row--4"
          role="tablist"
          aria-label="Inspect each stage of dataset construction and QLoRA validation"
        >
          {stages.map((st, idx) => (
            <div key={st.num} className="pub-pipeline-slot">
              {idx > 0 && <ArrowRight className="pub-flow-sep" size={13} aria-hidden="true" />}
              <button
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`pub-stage-btn pub-stage-btn--compact ${activeIdx === idx ? "is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="pub-node-step">Step {st.num}</span>
                <span className="pub-node-title">{st.short}</span>
              </button>
            </div>
          ))}
        </div>

        <div className="pub-stage-detail" role="tabpanel">
          <p className="pub-stage-detail-text">
            <strong>
              Step {current.num} · {current.title}:
            </strong>{" "}
            {current.detail}
          </p>
          <span className="pub-tradeoff-note">{current.metric}</span>
        </div>
      </div>

      <div className="pub-chart-split">
        <div className="pub-chart-block">
          <div className="pub-chart-heading">
            <span>Llama 3.2-3B (QLoRA) Evaluation Scores</span>
            <span className="pub-chart-sub">0.00–1.00 scale</span>
          </div>
          <div className="pub-gain-chart">
            <div className="pub-axis-ticks" aria-hidden="true">
              <span>0.00</span>
              <span>0.50</span>
              <span>1.00</span>
            </div>
            {scores.map((s) => (
              <div key={s.label} className="pub-gain-row">
                <span className="pub-gain-label">{s.label}</span>
                <div className="pub-gain-track">
                  <div
                    className="pub-bar-fill pub-bar-fill--ours"
                    style={{ width: `${s.value * 100}%` }}
                  />
                </div>
                <span className="pub-bar-num pub-bar-num--accent">{s.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pub-chart-block">
          <div className="pub-chart-heading">
            <span>6,000-Dialogue Corpus Split</span>
            <span className="pub-chart-sub">4 domains · 3 languages</span>
          </div>
          <div className="pub-stacked-wrap">
            <div className="pub-stacked-bar" role="img" aria-label="6,000 dialogues: 5,725 in-domain (95.4%) and 275 out-of-domain safety cases (4.6%)">
              <div className="pub-stacked-seg pub-stacked-seg--main" style={{ width: "95.4%" }}>
                <span>5,725 grounded</span>
              </div>
              <div className="pub-stacked-seg pub-stacked-seg--guard" style={{ width: "4.6%" }} />
            </div>
            <div className="pub-stacked-legend">
              <span className="pub-legend-item">
                <span className="pub-swatch pub-swatch--ours" />
                5,725 In-Domain Multi-turn (95.4%)
              </span>
              <span className="pub-legend-item">
                <span className="pub-swatch pub-swatch--ink" />
                275 OOD Safety Cases (4.6%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};

const Hclt2026OcrFigure = () => {
  const [mode, setMode] = useState<"before" | "after">("after");

  const shifts = [
    {
      label: "Learner Error Preservation",
      direction: "Higher is better ↑",
      before: 41.04,
      after: 62.3,
      beforeLabel: "41.04%",
      afterLabel: "62.30%",
      delta: "+21.26 pp",
    },
    {
      label: "Overall Over-Correction",
      direction: "Lower is better ↓",
      before: 39.78,
      after: 22.63,
      beforeLabel: "39.78%",
      afterLabel: "22.63%",
      delta: "−17.15 pp",
    },
    {
      label: "Spelling & Phonological Over-Correction",
      direction: "Lower is better ↓",
      before: 55.5,
      after: 35.1,
      beforeLabel: "55.5%",
      afterLabel: "35.1%",
      delta: "−20.4 pp",
    },
  ];

  const SCALE_MAX = 80;

  return (
    <figure className="pub-figure" aria-label="Interactive figure for HCLT 2026 VLM Over-Correction Mitigation paper">
      <div className="pub-fig-header">
        <div>
          <span className="pub-fig-kicker">Interactive Before / After · Qwen3.5-4B</span>
          <h4 className="pub-fig-title">Mitigating VLM Language-Prior Over-Correction on L2 Handwriting</h4>
        </div>
        <div className="pub-fig-legend" aria-hidden="true">
          <span className="pub-legend-item">
            <span className="pub-dot-swatch pub-dot-swatch--base" />
            Base Qwen3.5-4B
          </span>
          <span className="pub-legend-item">
            <span className="pub-dot-swatch pub-dot-swatch--ours" />
            40k Error-Preserving SFT
          </span>
        </div>
      </div>

      {/* Interactive Before vs After mechanism toggle */}
      <div className="pub-arch-band">
        <div
          className="pub-toggle-row"
          role="tablist"
          aria-label="Compare base VLM against error-preserving fine-tuned VLM"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            className={`pub-stage-btn ${mode === "before" ? "is-active" : ""}`}
            onClick={() => setMode("before")}
          >
            <span className="pub-node-step">Before SFT · Language-Prior Bias</span>
            <span className="pub-node-title">Base Qwen3.5-4B</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            className={`pub-stage-btn ${mode === "after" ? "is-active" : ""}`}
            onClick={() => setMode("after")}
          >
            <span className="pub-node-step">After 40k SFT · 60k Synthetic Corpus</span>
            <span className="pub-node-title">Error-Preserving Qwen3.5-4B</span>
          </button>
        </div>

        <div className="pub-stage-detail" role="tabpanel">
          {mode === "before" ? (
            <>
              <p className="pub-stage-detail-text">
                <strong>Base VLM:</strong> Language priors silently auto-correct learner mistakes —{" "}
                <strong>39.78%</strong> over-corrected (<strong>55.5%</strong> spelling/phonological),
                only <strong>41.04%</strong> preserved.
              </p>
              <span className="pub-tradeoff-note">41.04% preserved</span>
            </>
          ) : (
            <>
              <p className="pub-stage-detail-text">
                <strong>40k Error-Preserving SFT:</strong> Decodes literal handwriting —{" "}
                <strong>62.30%</strong> preserved (<strong>+21.26 pp</strong>) and{" "}
                <strong>22.63%</strong> over-correction (<strong>−17.15 pp</strong>).
              </p>
              <span className="pub-tradeoff-note">Real-handwriting CER rose (domain gap)</span>
            </>
          )}
        </div>
      </div>

      {/* Unified Dumbbell / Directional Shift Chart (0%–80%) */}
      <div className="pub-chart-block">
        <div className="pub-chart-heading">
          <span>Synthetic Learner-Error Handwriting Shift (0%–80% Scale)</span>
          <span className="pub-chart-sub">Gray = Base · Orange = 40k SFT</span>
        </div>
        <div className="pub-dumbbell-chart">
          <div className="pub-axis-ticks pub-axis-ticks--80" aria-hidden="true">
            <span>0%</span>
            <span>20%</span>
            <span>40%</span>
            <span>60%</span>
            <span>80%</span>
          </div>
          {shifts.map((s) => {
            const bPct = (s.before / SCALE_MAX) * 100;
            const aPct = (s.after / SCALE_MAX) * 100;
            const left = Math.min(bPct, aPct);
            const width = Math.abs(aPct - bPct);
            const movingRight = aPct > bPct;
            return (
              <div key={s.label} className="pub-dumbbell-row">
                <div className="pub-paired-meta">
                  <span className="pub-paired-label">
                    {s.label}{" "}
                    <span className="pub-dir-hint">({s.direction})</span>
                  </span>
                  <span className="pub-delta-pill">{s.delta}</span>
                </div>
                <div className="pub-dumbbell-line">
                  <div className="pub-dumbbell-track">
                    <span
                      className={`pub-dumbbell-connector ${
                        movingRight ? "is-right" : "is-left"
                      }`}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    />
                    <span
                      className={`pub-dumbbell-dot pub-dumbbell-dot--base ${
                        mode === "before" ? "is-ringed" : ""
                      }`}
                      style={{ left: `${bPct}%` }}
                      title={`Base Qwen3.5-4B: ${s.beforeLabel}`}
                    />
                    <span
                      className={`pub-dumbbell-dot pub-dumbbell-dot--ours ${
                        mode === "after" ? "is-ringed" : ""
                      }`}
                      style={{ left: `${aPct}%` }}
                      title={`40k SFT Qwen3.5-4B: ${s.afterLabel}`}
                    />
                  </div>
                  <span className="pub-dumbbell-nums">
                    <span className={mode === "before" ? "is-bold" : ""}>{s.beforeLabel}</span>
                    {" → "}
                    <span className={`pub-bar-num--accent ${mode === "after" ? "is-bold" : ""}`}>
                      {s.afterLabel}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
};

export const PublicationFigure = ({ paperId }: { paperId: string }) => {
  switch (paperId) {
    case "pub-hclt-2026-1":
      return <Hclt2026GecFigure />;
    case "pub-kiise-2026":
      return <Kiise2026RagFigure />;
    case "pub-hclt-2025":
      return <Hclt2025DatasetFigure />;
    case "pub-hclt-2026-2":
      return <Hclt2026OcrFigure />;
    default:
      return null;
  }
};
