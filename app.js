(() => {
  const DATA = window.RESEARCH_DATA;
  if (!DATA) return;

  const STORAGE_LANG = "xwb_site_lang";
  const STORAGE_THEME = "xwb_site_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG) || DATA.meta.defaultLang || "en";
  if (currentLang !== "en" && currentLang !== "zh") currentLang = "en";

  let currentCategory = "all";
  let searchQuery = "";
  let activeStudyId = null;

  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>`
  };

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[currentLang] ?? val.en ?? val.zh ?? "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Custom theme-aware SVG architecture diagrams for each research study */
  function getDiagramSvg(key) {
    const isZh = currentLang === "zh";
    const defs = `
      <defs>
        <marker id="arr-${key}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-arrow)" />
        </marker>
        <marker id="arr-acc-${key}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>`;

    if (key === "memory-repair") {
      return `
      <svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agent Memory Lifecycle & Dependency Repair Diagram">
        ${defs}
        <rect x="18" y="84" width="118" height="72" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="77" y="114" text-anchor="middle" font-size="12" font-weight="600" fill="var(--diag-text)">${isZh ? "上游来源更新" : "Source Update"}</text>
        <text x="77" y="134" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "知识 / 状态变更" : "Version Drift"}</text>

        <line x1="136" y1="120" x2="174" y2="120" stroke="var(--diag-arrow)" stroke-width="1.6" marker-end="url(#arr-${key})"/>

        <rect x="176" y="34" width="154" height="172" rx="12" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="253" y="58" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">${isZh ? "不完整依赖图" : "Incomplete Dep. Graph"}</text>
        <rect x="192" y="72" width="122" height="32" rx="7" fill="var(--diag-node)" stroke="var(--diag-stroke)"/>
        <text x="253" y="92" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "漏记 · 缺失溯源边" : "Missing Links"}</text>
        <rect x="192" y="114" width="122" height="32" rx="7" fill="var(--diag-node)" stroke="var(--diag-stroke)"/>
        <text x="253" y="134" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "误连 · 虚假传播" : "Spurious Edges"}</text>
        <rect x="192" y="156" width="122" height="32" rx="7" fill="var(--diag-node)" stroke="var(--diag-stroke)"/>
        <text x="253" y="176" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "版本错配 · 过时复用" : "Version Mismatch"}</text>

        <line x1="330" y1="120" x2="366" y2="120" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr-acc-${key})"/>

        <rect x="368" y="48" width="126" height="62" rx="10" fill="var(--diag-node)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="431" y="74" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "失效诊断与审计" : "Failure Diagnosis"}</text>
        <text x="431" y="93" text-anchor="middle" font-size="10" fill="var(--accent)">${isZh ? "选择性高风险筛选" : "Selective Auditing"}</text>

        <line x1="431" y1="110" x2="431" y2="132" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>

        <rect x="368" y="134" width="126" height="62" rx="10" fill="var(--diag-node)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="431" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "预算受限修复" : "Budgeted Repair"}</text>
        <text x="431" y="179" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "收益 / 成本最优" : "Cost-Aware Update"}</text>

        <line x1="494" y1="165" x2="522" y2="135" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="524" y="84" width="98" height="72" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="573" y="114" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "离线多策略" : "Offline Eval"}</text>
        <text x="573" y="134" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "对照评测框架" : "Multi-Strategy"}</text>
      </svg>`;
    }

    if (key === "prefix-routing") {
      return `
      <svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prefix-Cache Hierarchical Routing Diagram">
        ${defs}
        <rect x="16" y="78" width="114" height="74" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="73" y="108" text-anchor="middle" font-size="12" font-weight="600" fill="var(--diag-text)">AppWorld</text>
        <text x="73" y="128" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "零数据公开特征" : "Public Features"}</text>

        <line x1="130" y1="115" x2="162" y2="115" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="164" y="68" width="112" height="94" rx="10" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="220" y="103" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">${isZh ? "分层路由器" : "Feature Router"}</text>
        <text x="220" y="123" text-anchor="middle" font-size="10" fill="var(--diag-text)">${isZh ? "经验覆盖分层" : "Coverage Tiers"}</text>
        <text x="220" y="141" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "跨模型校准" : "Cross-Model Calib."}</text>

        <line x1="276" y1="92" x2="314" y2="70" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>
        <line x1="276" y1="138" x2="314" y2="160" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="316" y="34" width="174" height="68" rx="10" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="403" y="62" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">${isZh ? "核心共享前缀 (KV Cache)" : "Shared Core Prefix"}</text>
        <text x="403" y="82" text-anchor="middle" font-size="10" fill="var(--diag-text)">${isZh ? "高频复用 · 前缀缓存命中" : "High Reuse · KV Cache Hit"}</text>

        <rect x="316" y="128" width="174" height="68" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="403" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "动态后缀检索" : "Dynamic Suffix Retrieval"}</text>
        <text x="403" y="176" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "任务相关 · 位置效应分析" : "Task-Specific · Positional Study"}</text>

        <line x1="490" y1="68" x2="520" y2="104" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>
        <line x1="490" y1="162" x2="520" y2="126" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="522" y="72" width="102" height="86" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="573" y="102" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "成本—效果" : "Cost–Effect"}</text>
        <text x="573" y="121" text-anchor="middle" font-size="10" fill="var(--accent)">${isZh ? "零泄漏分区" : "Zero-Leakage"}</text>
        <text x="573" y="139" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">Pareto Eval</text>
      </svg>`;
    }

    if (key === "env-audit") {
      return `
      <svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive Environment Admission & Auditing Diagram">
        ${defs}
        <rect x="18" y="42" width="136" height="58" rx="9" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="86" y="67" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "交互式任务规格" : "Task Specification"}</text>
        <text x="86" y="85" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "约束与边界检查" : "Spec Completeness"}</text>

        <rect x="18" y="130" width="136" height="58" rx="9" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="86" y="155" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "固定容器镜像" : "Pinned Docker Env"}</text>
        <text x="86" y="173" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "确定性与镜像审查" : "Image Review Std."}</text>

        <line x1="154" y1="71" x2="196" y2="104" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>
        <line x1="154" y1="159" x2="196" y2="126" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="198" y="54" width="154" height="122" rx="12" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="275" y="84" text-anchor="middle" font-size="12" font-weight="600" fill="var(--accent)">Verifier / Oracle</text>
        <text x="275" y="106" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "验证器契约核验" : "Contract Admission"}</text>
        <line x1="218" y1="120" x2="332" y2="120" stroke="var(--accent-border)" stroke-width="1"/>
        <text x="275" y="142" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--diag-text)">${isZh ? "盲化审计字典" : "Blinded Audit Dict"}</text>
        <text x="275" y="160" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "Badcase 状态归因" : "Defect vs. Capability"}</text>

        <line x1="352" y1="115" x2="394" y2="115" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr-acc-${key})"/>

        <rect x="396" y="42" width="224" height="146" rx="12" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="508" y="68" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "跨模型 / 跨框架对照实验" : "Cross-Model Controlled Eval"}</text>
        <rect x="414" y="84" width="188" height="38" rx="7" fill="var(--diag-bg)" stroke="var(--diag-stroke)"/>
        <text x="508" y="107" text-anchor="middle" font-size="10.5" fill="var(--accent)">${isZh ? "筛选偏差检验 (Selection Bias)" : "Selection Bias Detection"}</text>
        <rect x="414" y="132" width="188" height="38" rx="7" fill="var(--diag-bg)" stroke="var(--diag-stroke)"/>
        <text x="508" y="155" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "能力盲区识别 (Blind Spots)" : "Capability Blind-Spot Audit"}</text>
      </svg>`;
    }

    if (key === "nipt-modeling") {
      return `
      <svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NIPT Clinical Timing & Anomaly Detection Diagram">
        ${defs}
        <rect x="16" y="78" width="112" height="74" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="72" y="107" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "976 条临床样本" : "976 NIPT Records"}</text>
        <text x="72" y="127" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "清洗 + Z-score" : "Clean & Z-Score"}</text>

        <line x1="128" y1="98" x2="168" y2="68" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>
        <line x1="128" y1="132" x2="168" y2="162" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <!-- Top Track: Timing Optimization -->
        <rect x="170" y="30" width="194" height="72" rx="10" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="267" y="55" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--accent)">${isZh ? "风险断点分组 + GAMM" : "BMI Breakpoints + GAMM"}</text>
        <text x="267" y="74" text-anchor="middle" font-size="10" fill="var(--diag-text)">RF R²=0.564 → GAMM R²=0.844</text>
        <text x="267" y="91" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "多因素交互时点求解" : "Multi-Factor Interactions"}</text>

        <line x1="364" y1="66" x2="404" y2="66" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>

        <rect x="406" y="30" width="214" height="72" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="513" y="56" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "1,000 次蒙特卡洛验证" : "1,000× Monte Carlo"}</text>
        <text x="513" y="76" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent)">${isZh ? "±2.0% 误差 → σ = 0.2 周" : "±2.0% Noise → σ = 0.2 wk"}</text>
        <text x="513" y="92" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "稳健临床决策窗口" : "Robust Optimal Window"}</text>

        <!-- Bottom Track: Anomaly Detection -->
        <rect x="170" y="128" width="194" height="72" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="267" y="153" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "SMOTE 1:1 均衡采样" : "SMOTE 1:1 Balancing"}</text>
        <text x="267" y="172" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "11% 异常 (67/605) → 674 条" : "11% Anomalies → 674 Samples"}</text>
        <text x="267" y="189" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "显著性筛选 + Logistic" : "Screening + Logistic"}</text>

        <line x1="364" y1="164" x2="404" y2="164" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="406" y="128" width="214" height="72" rx="10" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="513" y="154" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "PR 曲线阈值调优 (0.31)" : "PR Threshold Tuning (0.31)"}</text>
        <text x="513" y="174" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent)">AUC 0.7974 · Recall 90.10%</text>
        <text x="513" y="190" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">Precision 63.64% · Python Pipeline</text>
      </svg>`;
    }

    // ai4psyc-fusion
    return `
      <svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI4PSYC Multimodal Fusion Architecture Diagram">
        ${defs}
        <rect x="20" y="28" width="142" height="48" rx="9" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="91" y="50" text-anchor="middle" font-size="11" font-weight="600" fill="var(--diag-text)">${isZh ? "开放访谈 / 问卷文本" : "Open-Ended Text"}</text>
        <text x="91" y="66" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "预训练语言模型表征" : "Pretrained LM Encoder"}</text>

        <rect x="20" y="91" width="142" height="48" rx="9" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="91" y="113" text-anchor="middle" font-size="11" font-weight="600" fill="var(--diag-text)">${isZh ? "语音信号流" : "Speech Acoustics"}</text>
        <text x="91" y="129" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "采集清洗与声学特征" : "Cleaned Audio Features"}</text>

        <rect x="20" y="154" width="142" height="48" rx="9" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="91" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--diag-text)">${isZh ? "生理时序信号" : "Physiological Signals"}</text>
        <text x="91" y="192" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">${isZh ? "多源对齐与标准化" : "Aligned Time-Series"}</text>

        <line x1="162" y1="52" x2="226" y2="95" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arr-acc-${key})"/>
        <line x1="162" y1="115" x2="226" y2="115" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>
        <line x1="162" y1="178" x2="226" y2="135" stroke="var(--diag-arrow)" stroke-width="1.5" marker-end="url(#arr-${key})"/>

        <rect x="228" y="54" width="176" height="122" rx="12" fill="var(--diag-node-accent)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="316" y="88" text-anchor="middle" font-size="12" font-weight="600" fill="var(--accent)">${isZh ? "跨模态注意力融合" : "Cross-Modal Attention"}</text>
        <text x="316" y="110" text-anchor="middle" font-size="10.5" fill="var(--diag-text)">${isZh ? "特征对齐与语义映射" : "Feature Alignment"}</text>
        <line x1="248" y1="126" x2="384" y2="126" stroke="var(--accent-border)"/>
        <text x="316" y="148" text-anchor="middle" font-size="10" fill="var(--diag-sub)">${isZh ? "统一量化评估口径" : "Unified Eval Protocol"}</text>

        <line x1="404" y1="115" x2="446" y2="115" stroke="var(--accent)" stroke-width="1.6" marker-end="url(#arr-acc-${key})"/>

        <rect x="448" y="66" width="172" height="98" rx="12" fill="var(--diag-node)" stroke="var(--diag-stroke)" stroke-width="1.4"/>
        <text x="534" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--diag-text)">${isZh ? "客观心理状态指标" : "Objective Indicators"}</text>
        <text x="534" y="119" text-anchor="middle" font-size="10" fill="var(--accent)">${isZh ? "可解释量化输出" : "Interpretable Scoring"}</text>
        <text x="534" y="139" text-anchor="middle" font-size="9.5" fill="var(--diag-sub)">AI + Psychology Lab</text>
      </svg>`;
  }

  /* Toast */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(msg);
    }
  }

  /* Theme */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function getFilteredStudies() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.studies.filter((s) => {
      if (currentCategory !== "all" && s.category !== currentCategory) return false;
      if (!q) return true;
      const haystack = [
        s.title.en, s.title.zh,
        s.summary.en, s.summary.zh,
        s.affiliation.en, s.affiliation.zh,
        ...(s.tags || [])
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderHeaderAndHero() {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = currentLang === "zh"
      ? `${DATA.ui.brandName.zh} · ${DATA.ui.brandSub.zh}`
      : `${DATA.ui.brandName.en} · Academic Research Portfolio`;

    document.getElementById("brand-home").textContent = t(DATA.ui.brandName);
    document.getElementById("brand-home").href = DATA.meta.homepageUrl;
    document.getElementById("brand-sub").textContent = t(DATA.ui.brandSub);
    document.getElementById("back-home-link").href = DATA.meta.homepageUrl;
    document.getElementById("back-home-text").textContent = t(DATA.ui.backHome);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    document.getElementById("hero-title").textContent = t(DATA.ui.heroTitle);
    document.getElementById("hero-desc").textContent = t(DATA.ui.heroDesc);

    const trackCount = new Set(DATA.studies.map((s) => s.category)).size;
    document.getElementById("stat-strip").innerHTML = `
      <div class="stat-box">
        <div class="stat-val">${DATA.studies.length}</div>
        <div class="stat-label">${escapeHtml(t(DATA.ui.stats.studies))}</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${trackCount}</div>
        <div class="stat-label">${escapeHtml(t(DATA.ui.stats.tracks))}</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${escapeHtml(t(DATA.ui.stats.lab))}</div>
        <div class="stat-label">${escapeHtml(t(DATA.ui.stats.labSub))}</div>
      </div>
    `;

    const searchInput = document.getElementById("search-input");
    searchInput.placeholder = t(DATA.ui.searchPlaceholder);

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${t(DATA.ui.footer)}`;
    document.getElementById("footer-home-link").textContent = t(DATA.ui.backHome);
    document.getElementById("footer-home-link").href = DATA.meta.homepageUrl;
    document.getElementById("footer-github-link").href = DATA.meta.githubUrl;
    document.getElementById("footer-updated").textContent =
      currentLang === "zh"
        ? `更新于 ${t(DATA.meta.lastUpdated)}`
        : `Updated ${t(DATA.meta.lastUpdated)}`;
  }

  function renderFilters() {
    const bar = document.getElementById("filter-bar");
    bar.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.studies.length
            : DATA.studies.filter((s) => s.category === cat.id).length;
        return `
          <button type="button" class="filter-btn ${cat.id === currentCategory ? "active" : ""}" data-cat="${cat.id}" role="tab" aria-selected="${cat.id === currentCategory}">
            <span>${escapeHtml(t(cat.label))}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.dataset.cat;
        renderFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    const list = getFilteredStudies();

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">${escapeHtml(t(DATA.ui.emptySearch))}</div>`;
      return;
    }

    const useFeatured = currentCategory === "all" && !searchQuery.trim();

    grid.innerHTML = list
      .map((study, idx) => {
        const isFeatured = useFeatured && study.featured && idx === 0;
        const visualHtml = study.figureUrl
          ? `<img src="${escapeHtml(study.figureUrl)}" alt="${escapeHtml(t(study.title))}" />`
          : getDiagramSvg(study.diagramKey);

        const metricsHtml = (study.metrics || [])
          .slice(0, 3)
          .map(
            (m) =>
              `<span class="metric-pill">${escapeHtml(t(m.label))}: <strong>${escapeHtml(t(m.value))}</strong></span>`
          )
          .join("");

        const tagsHtml = (study.tags || [])
          .slice(0, isFeatured ? 5 : 3)
          .map((tag) => `<span class="mini-tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="study-card ${isFeatured ? "featured" : ""}" data-study-id="${escapeHtml(study.id)}" tabindex="0" role="button" aria-label="${escapeHtml(t(study.title))}">
            <div class="card-visual">${visualHtml}</div>
            <div class="card-body">
              <div class="card-meta-row">
                <span class="status-tag">${escapeHtml(t(study.status))}</span>
                <span class="card-period">${escapeHtml(t(study.period))}</span>
              </div>
              <div class="card-affil">${escapeHtml(t(study.affiliation))}</div>
              <h2 class="card-title">${escapeHtml(t(study.title))}</h2>
              <p class="card-summary">${escapeHtml(t(study.summary))}</p>
              <div class="card-metrics">${metricsHtml}</div>
              <div class="card-footer">
                <div class="tag-row">${tagsHtml}</div>
                <span class="inspect-cta">${escapeHtml(t(DATA.ui.openDetail))}${ICONS.arrow}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".study-card").forEach((card) => {
      const open = () => openStudyModal(card.dataset.studyId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* Modal Reader */
  function renderModalContent(study) {
    const m = DATA.ui.modal;
    document.getElementById("modal-prev").textContent = `← ${t(m.prev)}`;
    document.getElementById("modal-next").textContent = `${t(m.next)} →`;
    document.getElementById("modal-copy-link").textContent = t(m.copyLink);
    document.getElementById("modal-close").textContent = `${t(m.close)} ✕`;

    const visualHtml = study.figureUrl
      ? `<img src="${escapeHtml(study.figureUrl)}" alt="${escapeHtml(t(study.title))}" />`
      : getDiagramSvg(study.diagramKey);

    const metricsHtml = (study.metrics || [])
      .map(
        (item) => `
        <div class="modal-metric-card">
          <div class="modal-metric-val">${escapeHtml(t(item.value))}</div>
          <div class="modal-metric-label">${escapeHtml(t(item.label))}</div>
        </div>`
      )
      .join("");

    const linkButtons = [];
    const linkOrder = ["paper", "arxiv", "code", "report", "demo"];
    linkOrder.forEach((key) => {
      if (study.links && study.links[key]) {
        linkButtons.push(
          `<a class="modal-btn" href="${escapeHtml(study.links[key])}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(DATA.ui.linkLabels[key]))} ↗</a>`
        );
      }
    });

    if (study.bibtex) {
      linkButtons.push(
        `<button type="button" class="modal-btn" id="copy-bib-modal">${escapeHtml(t(m.copyBibtex))}</button>`
      );
    }

    const methodBullets = (study.method[currentLang] || study.method.en)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const evalBullets = (study.evaluation[currentLang] || study.evaluation.en)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const tagsHtml = (study.tags || [])
      .map((tag) => `<span class="mini-tag">${escapeHtml(tag)}</span>`)
      .join("");

    const content = document.getElementById("modal-content");
    content.innerHTML = `
      <div>
        <div class="card-meta-row">
          <span class="status-tag">${escapeHtml(t(study.status))}</span>
          <span class="card-period">${escapeHtml(t(study.period))}</span>
        </div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(t(study.title))}</h2>
        <div class="modal-affil">${escapeHtml(t(study.affiliation))} · ${escapeHtml(t(study.role))}</div>
      </div>

      <div class="modal-metrics-grid">${metricsHtml}</div>

      <div class="modal-figure-box">
        ${visualHtml}
        <p class="modal-figure-caption">${escapeHtml(t(study.figureCaption))}</p>
      </div>

      <section class="modal-section">
        <h3>${escapeHtml(t(m.problem))}</h3>
        <p>${escapeHtml(t(study.problem))}</p>
      </section>

      <section class="modal-section">
        <h3>${escapeHtml(t(m.method))}</h3>
        <ul class="modal-list">${methodBullets}</ul>
      </section>

      <section class="modal-section">
        <h3>${escapeHtml(t(m.evaluation))}</h3>
        <ul class="modal-list">${evalBullets}</ul>
      </section>

      <section class="modal-section">
        <h3>${escapeHtml(t(m.artifacts))}</h3>
        <div class="tag-row">${tagsHtml}</div>
        ${
          linkButtons.length
            ? `<div class="artifact-actions">${linkButtons.join("")}</div>`
            : `<div class="artifact-note">${escapeHtml(t(m.artifactsPending))}</div>`
        }
        ${
          study.bibtex
            ? `<div class="bibtex-box"><pre>${escapeHtml(study.bibtex)}</pre></div>`
            : ""
        }
      </section>
    `;

    const bibBtn = document.getElementById("copy-bib-modal");
    if (bibBtn && study.bibtex) {
      bibBtn.addEventListener("click", () => copyText(study.bibtex, t(m.bibtexCopied)));
    }
    content.scrollTop = 0;
  }

  function openStudyModal(id, updateHash = true) {
    const study = DATA.studies.find((s) => s.id === id);
    if (!study) return;
    activeStudyId = id;
    renderModalContent(study);

    const backdrop = document.getElementById("modal-backdrop");
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("open"));
    document.body.classList.add("modal-open");

    if (updateHash) {
      history.replaceState(null, "", `#study=${encodeURIComponent(id)}`);
    }
  }

  function closeStudyModal() {
    const backdrop = document.getElementById("modal-backdrop");
    if (!activeStudyId) return;
    activeStudyId = null;
    backdrop.classList.remove("open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      if (!activeStudyId) backdrop.hidden = true;
    }, 200);
    if (window.location.hash.startsWith("#study=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function stepModal(delta) {
    if (!activeStudyId) return;
    const list = DATA.studies;
    const idx = list.findIndex((s) => s.id === activeStudyId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + list.length) % list.length;
    openStudyModal(list[nextIdx].id);
  }

  function renderAll() {
    renderHeaderAndHero();
    renderFilters();
    renderGallery();
    if (activeStudyId) {
      const study = DATA.studies.find((s) => s.id === activeStudyId);
      if (study) renderModalContent(study);
    }
  }

  /* Event Bindings */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem(STORAGE_LANG, currentLang);
        renderAll();
      }
    });
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGallery();
  });

  document.getElementById("modal-close").addEventListener("click", closeStudyModal);
  document.getElementById("modal-prev").addEventListener("click", () => stepModal(-1));
  document.getElementById("modal-next").addEventListener("click", () => stepModal(1));
  document.getElementById("modal-copy-link").addEventListener("click", () => {
    if (!activeStudyId) return;
    const url = `${window.location.origin}${window.location.pathname}#study=${encodeURIComponent(activeStudyId)}`;
    copyText(url, t(DATA.ui.modal.linkCopied));
  });

  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeStudyModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!activeStudyId) return;
    if (e.key === "Escape") closeStudyModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  function checkInitialHash() {
    const match = window.location.hash.match(/^#study=([^&]+)/);
    if (match) {
      const id = decodeURIComponent(match[1]);
      if (DATA.studies.some((s) => s.id === id)) {
        openStudyModal(id, false);
      }
    }
  }

  initTheme();
  renderAll();
  checkInitialHash();
})();
