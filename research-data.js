/**
 * Academic Research Portfolio Configuration (Bilingual: EN / ZH)
 * --------------------------------------------------------------
 * Dedicated research showcase hosted independently at:
 *   https://xwb2006.github.io/research/
 *
 * Maintenance:
 * - Add a new study by appending an object to `studies`.
 * - Attach a real figure by setting `figureUrl: "assets/fig.png"` (falls back to built-in SVG diagram).
 * - Fill `links` (`paper`, `arxiv`, `code`, `report`, `demo`) and `bibtex` whenever artifacts go public.
 */

window.RESEARCH_DATA = {
  meta: {
    defaultLang: "en",
    homepageUrl: "https://xwb2006.github.io/",
    githubUrl: "https://github.com/xwb2006",
    lastUpdated: {
      en: "December 2026",
      zh: "2026 年 12 月"
    }
  },

  ui: {
    brandName: { en: "Wenbo Xie", zh: "谢文博" },
    brandSub: { en: "Research", zh: "研究作品集" },
    backHome: { en: "Homepage", zh: "个人主页" },
    heroTitle: {
      en: "Selected Research & Technical Studies",
      zh: "科研课题与技术研究作品集"
    },
    heroDesc: {
      en: "An independent archive of ongoing and completed academic studies spanning LLM Agent memory systems, prefix-cache routing, interactive evaluation auditing, statistical risk modeling, and multimodal AI4X.",
      zh: "独立收录现有科研课题与技术研究，涵盖大模型 Agent 记忆系统、前缀缓存分层路由、交互式环境评测审计、统计风险建模及多模态 AI4X 跨学科研究。"
    },
    stats: {
      studies: { en: "Research Studies", zh: "收录研究课题" },
      tracks: { en: "Research Areas", zh: "核心研究方向" },
      lab: { en: "GSAI · RUC", zh: "高瓴 AI · 人大" },
      labSub: { en: "Primary Research Group", zh: "主要科研平台" }
    },
    searchPlaceholder: {
      en: "Search topic, method, or tag...",
      zh: "按课题、方法或标签检索..."
    },
    openDetail: { en: "Inspect Study", zh: "查看研究详情" },
    emptySearch: {
      en: "No matching research studies found. Try clearing the search filter.",
      zh: "未找到匹配的研究课题，请尝试清空筛选关键词。"
    },
    modal: {
      problem: { en: "01 · Problem & Motivation", zh: "01 · 研究问题与动机" },
      method: { en: "02 · Methodology & System Design", zh: "02 · 方法与系统设计" },
      evaluation: { en: "03 · Evaluation & Key Outcomes", zh: "03 · 评测体系与核心成果" },
      artifacts: { en: "04 · Stack & Artifacts", zh: "04 · 技术栈与研究产出" },
      figureLabel: { en: "System & Method Overview", zh: "方法与系统架构概览" },
      copyLink: { en: "Copy Study Link", zh: "复制本课题链接" },
      linkCopied: { en: "Direct study link copied", zh: "已复制该研究直达链接" },
      copyBibtex: { en: "Copy BibTeX", zh: "复制 BibTeX" },
      bibtexCopied: { en: "BibTeX copied to clipboard", zh: "BibTeX 已复制到剪贴板" },
      artifactsPending: {
        en: "Manuscript / repository links will be added upon public release.",
        zh: "相关论文预印本与代码仓库将在公开后补充链接。"
      },
      prev: { en: "Previous", zh: "上一篇" },
      next: { en: "Next", zh: "下一篇" },
      close: { en: "Close", zh: "关闭" }
    },
    linkLabels: {
      paper: { en: "Paper", zh: "论文" },
      arxiv: { en: "arXiv", zh: "arXiv" },
      code: { en: "Code", zh: "代码" },
      report: { en: "Report", zh: "技术报告" },
      demo: { en: "Demo", zh: "演示" }
    },
    footer: {
      en: "Wenbo Xie · Academic Research Portfolio",
      zh: "谢文博 · 学术研究作品集"
    }
  },

  categories: [
    { id: "all", label: { en: "All Studies", zh: "全部研究" } },
    { id: "agent", label: { en: "LLM Agents", zh: "大模型 Agent" } },
    { id: "modeling", label: { en: "Statistical ML & Modeling", zh: "统计学习与建模" } },
    { id: "ai4x", label: { en: "Multimodal & AI4X", zh: "多模态与 AI4X" } }
  ],

  studies: [
    {
      id: "agent-memory-repair",
      featured: true,
      category: "agent",
      status: { en: "Ongoing Research", zh: "科研进行中" },
      period: { en: "2025.11 – Present", zh: "2025.11 - 至今" },
      affiliation: {
        en: "Gaoling School of AI, RUC · Assoc. Prof. Yankai Lin's Group",
        zh: "高瓴人工智能学院 · 林衍凯副教授科研团队"
      },
      role: { en: "Undergraduate Researcher", zh: "课题组成员" },
      title: {
        en: "Agent Memory Lifecycle Management & Dependency Repair under Incomplete Provenance",
        zh: "不完整依赖下的 Agent 记忆生命周期管理与预算受限修复机制"
      },
      summary: {
        en: "Diagnoses stale memory reuse and error propagation after upstream source updates, formulating selective auditing and budget-constrained repair under incomplete dependency graphs.",
        zh: "聚焦外部来源更新后 Agent 过时记忆复用与级联错误传播问题，研究不完整依赖图下的失效诊断、选择性审计与预算受限修复机制。"
      },
      metrics: [
        { label: { en: "Failure Modes", zh: "依赖缺陷类型" }, value: "3 Types" },
        { label: { en: "Core Mechanism", zh: "核心机制" }, value: { en: "Selective Audit", zh: "选择性审计" } },
        { label: { en: "Evaluation", zh: "实验框架" }, value: { en: "Offline Multi-Strategy", zh: "离线多策略对照" } }
      ],
      diagramKey: "memory-repair",
      figureCaption: {
        en: "Lifecycle pipeline from upstream source updates through incomplete dependency graphs to selective auditing and budgeted memory repair.",
        zh: "从上游来源更新出发，经不完整依赖图诊断、选择性审计到预算受限记忆修复与离线多策略评估的完整流程。"
      },
      problem: {
        en: "Long-lived LLM Agents rely on persistent memory stores derived from external knowledge sources and past trajectories. When upstream sources change, stale memories are repeatedly retrieved and amplify downstream reasoning errors. In realistic systems, provenance graphs are rarely complete—suffering from missing dependency links, spurious edges, and version mismatches—making naive full invalidation prohibitively expensive.",
        zh: "长期运行的 LLM Agent 依赖由外部知识源与历史轨迹构建的持久记忆库。当上游来源发生变更时，过时记忆会被反复检索并引发下游推理的级联错误。现实系统中的溯源依赖图往往不完整（存在漏记、误连与版本错配），导致全量重建成本过高、简单失效策略难以准确清理。"
      },
      method: {
        en: [
          "Formalized three practical dependency graph corruption modes—missing edges (omitted provenance), spurious links (false propagation), and version mismatches—within an agent memory lifecycle model.",
          "Designed failure diagnosis and selective auditing policies that prioritize high-impact suspect memory nodes rather than exhaustively re-verifying the entire store.",
          "Studied budget-constrained repair mechanisms balancing verification token/compute cost against downstream task accuracy recovery.",
          "Assisted in constructing an offline multi-strategy comparative evaluation framework enabling reproducible head-to-head benchmarks across audit and repair policies."
        ],
        zh: [
          "在 Agent 记忆生命周期框架内形式化刻画三类真实依赖缺陷：漏记（缺失溯源边）、误连（虚假传播边）与版本错配。",
          "研究基于失效诊断的选择性审计策略，优先定位高风险可疑记忆节点，避免对全库进行高昂的穷举复验。",
          "设计预算受限的修复调度机制，在有限审计/修复预算下权衡验证开销与任务准确率恢复幅度。",
          "协助搭建离线多策略对照评测框架，支持不同诊断、审计与修复策略在受控条件下的可复现对比实验。"
        ]
      },
      evaluation: {
        en: [
          "Built controlled offline benchmarks simulating upstream knowledge updates under varying rates of dependency incompleteness.",
          "Evaluated tradeoffs among staleness elimination rate, unnecessary recomputation overhead, and repair budget efficiency across multiple baseline and selective policies."
        ],
        zh: [
          "构建受控离线评测基准，模拟不同依赖完整度与上游更新比例下的记忆失效应对场景。",
          "从过时记忆清除率、误修/冗余重算开销及单位预算修复收益等维度，对多类基线与选择性修复策略开展系统对照。"
        ]
      },
      tags: ["LLM Agents", "Memory Lifecycle", "Dependency Repair", "Selective Auditing", "Offline Eval"],
      links: {},
      bibtex: ""
    },

    {
      id: "prefix-cache-routing",
      featured: false,
      category: "agent",
      status: { en: "Ongoing Research", zh: "科研进行中" },
      period: { en: "2025.11 – Present", zh: "2025.11 - 至今" },
      affiliation: {
        en: "Gaoling School of AI, RUC · Assoc. Prof. Yankai Lin's Group",
        zh: "高瓴人工智能学院 · 林衍凯副教授科研团队"
      },
      role: { en: "Undergraduate Researcher", zh: "课题组成员" },
      title: {
        en: "Experience Memory Calibration & Prefix-Cache Hierarchical Routing on AppWorld",
        zh: "面向 AppWorld 的经验记忆校准与前缀缓存分层路由研究"
      },
      summary: {
        en: "Investigates experience coverage stratification, zero-data public feature routing, cross-model calibration, and shared-prefix + dynamic-suffix KV-cache efficiency in interactive tool use.",
        zh: "面向 AppWorld 交互式工具调用环境，研究经验覆盖分层、零数据公开特征路由、跨模型校准与“核心共享前缀 + 动态后缀检索”位置效应。"
      },
      metrics: [
        { label: { en: "Environment", zh: "实验环境" }, value: "AppWorld" },
        { label: { en: "Partitioning", zh: "验证划分" }, value: { en: "Zero-Leakage", zh: "零泄漏分区" } },
        { label: { en: "Optimization", zh: "优化目标" }, value: { en: "Cost–Effect Pareto", zh: "成本—效果权衡" } }
      ],
      diagramKey: "prefix-routing",
      figureCaption: {
        en: "Hierarchical prompt layout separating cacheable shared core experience prefix from dynamically retrieved task-specific suffixes.",
        zh: "“核心共享前缀（KV 缓存复用）+ 动态后缀检索”分层路由与跨模型校准评测架构。"
      },
      problem: {
        en: "Retrieving past execution experiences improves multi-turn tool-use agents, yet injecting variable per-query contexts at the beginning of prompts invalidates KV prefix caches and increases inference latency and token cost. Meanwhile, uncalibrated experience injection across heterogeneous LLM backbones can degrade performance when coverage is mismatched.",
        zh: "在多轮工具调用 Agent 中注入历史经验记忆可显著提升任务完成度，但每次请求动态拼接不同上下文会频繁击穿 LLM 推理时的 KV 前缀缓存，推高延迟与算力成本；同时，未经校准的经验注入在不同基座模型间易出现覆盖错配与负迁移。"
      },
      method: {
        en: [
          "Stratified experience memory by task coverage on the AppWorld interactive tool-calling environment to separate broadly reusable core patterns from long-tail task trajectories.",
          "Explored zero-data public feature routing and cross-model calibration to decide when and how to activate experience guidance without target-split leakage.",
          "Analyzed positional effects of a \"shared core prefix + dynamic suffix retrieval\" architecture to maximize KV-cache reuse while preserving retrieval relevance.",
          "Constructed zero-leakage validation partitions alongside a unified cost–effectiveness evaluation suite tracking both task success and cache-aware token cost."
        ],
        zh: [
          "面向 AppWorld 交互式工具调用环境实施经验覆盖分层，区分高复用核心范式与长尾特定轨迹。",
          "研究零数据公开特征路由与跨模型校准策略，在不引入目标集泄漏的前提下自适应触发经验注入。",
          "系统分析“核心共享前缀 + 动态后缀检索”结构中的上下文位置效应，兼顾前缀缓存命中率与检索相关性。",
          "构建严格零泄漏验证分区与成本—效果联合评测体系，同步量化任务成功率与缓存感知推理开销。"
        ]
      },
      evaluation: {
        en: [
          "Evaluated hierarchical prefix/suffix layouts across multiple LLM backbones under strict zero-leakage splits.",
          "Measured end-to-end Pareto frontiers comparing task pass rates against prompt cache hit rates and effective inference cost."
        ],
        zh: [
          "在严格零泄漏数据划分下，面向多款异构基座模型评测分层前缀/后缀布局表现。",
          "建立任务通过率与前缀缓存命中率、有效推理成本之间的帕累托前沿对比分析。"
        ]
      },
      tags: ["AppWorld", "Prefix Caching", "Hierarchical Routing", "Cross-Model Calibration", "Zero-Leakage Eval"],
      links: {},
      bibtex: ""
    },

    {
      id: "interactive-env-audit",
      featured: false,
      category: "agent",
      status: { en: "Ongoing Research", zh: "科研进行中" },
      period: { en: "2025.11 – Present", zh: "2025.11 - 至今" },
      affiliation: {
        en: "Gaoling School of AI, RUC · Assoc. Prof. Yankai Lin's Group",
        zh: "高瓴人工智能学院 · 林衍凯副教授科研团队"
      },
      role: { en: "Undergraduate Researcher", zh: "课题组成员" },
      title: {
        en: "Interactive Training Environment Admission, Verifier Contracts & Blinded Data Auditing",
        zh: "交互式训练环境准入审查、验证器契约与盲化数据审计体系"
      },
      summary: {
        en: "Addresses cross-model and cross-framework selection bias via formal task specs, Verifier/Oracle contracts, fixed Docker container review standards, and blinded audit dictionaries.",
        zh: "围绕跨模型、跨框架筛选偏差与能力盲区假设，构建任务规格、Verifier/Oracle 契约、容器镜像审查标准与盲化审计字典。"
      },
      metrics: [
        { label: { en: "Audit Protocol", zh: "审计规范" }, value: { en: "Blinded Dictionary", zh: "盲化审计字典" } },
        { label: { en: "Verification", zh: "验证机制" }, value: "Verifier / Oracle" },
        { label: { en: "Reproducibility", zh: "复现环境" }, value: "Fixed Docker" }
      ],
      diagramKey: "env-audit",
      figureCaption: {
        en: "Admission and blinded auditing pipeline verifying task specifications, container determinism, and Verifier/Oracle contracts before cross-model evaluation.",
        zh: "覆盖任务规格、固定容器镜像与 Verifier/Oracle 契约校验的交互式环境准入及盲化审计流水线。"
      },
      problem: {
        en: "Interactive agent training and evaluation environments frequently suffer from brittle task specifications, flawed reward verifiers, non-deterministic container states, and subtle selection biases favoring specific agent frameworks or model families—distorting benchmark conclusions and training signals.",
        zh: "交互式 Agent 训练与评测环境常面临任务规格歧义、奖励验证器漏洞、容器环境非确定性以及偏向特定模型或框架的隐性筛选偏差，进而扭曲评测结论与强化学习训练信号。"
      },
      method: {
        en: [
          "Examined cross-model and cross-framework selection bias alongside capability blind-spot hypotheses in interactive agent benchmarks.",
          "Contributed to standardized task specification checklists and Verifier/Oracle contract rules ensuring sound, leak-free grading logic.",
          "Co-developed container image review standards (Docker / pinned images) and a blinded audit status dictionary for consistent badcase attribution.",
          "Assisted in designing cross-model controlled experimental protocols for reproducible batch re-evaluation."
        ],
        zh: [
          "围绕跨模型、跨框架筛选偏差与能力盲区假设，对交互式任务准入风险进行系统拆解。",
          "参与制定标准化任务规格清单与验证器（Verifier/Oracle）契约规则，确保判分逻辑严密、无捷径漏洞。",
          "协同制定容器镜像（Docker / 固定镜像）审查标准及盲化审计状态字典，规范 Badcase 归因口径。",
          "协助设计跨模型对照实验方案，支撑基于 Linux 与容器环境的批量复测与质量验证。"
        ]
      },
      evaluation: {
        en: [
          "Enabled structured triage of environment defects versus genuine model capability failures under blinded review.",
          "Improved reproducibility of multi-model interactive evaluations through pinned container snapshots and formal contract checks."
        ],
        zh: [
          "通过盲化审计字典有效分离“环境/验证器缺陷”与“模型真实能力盲区”。",
          "借助固定容器镜像与契约核查，提升多模型交互式批量复测的一致性与可复现性。"
        ]
      },
      tags: ["Verifier / Oracle", "Data Auditing", "Docker", "Selection Bias", "Agent Benchmarks"],
      links: {},
      bibtex: ""
    },

    {
      id: "nipt-risk-modeling",
      featured: false,
      category: "modeling",
      status: { en: "Beijing 2nd Prize", zh: "北京市二等奖" },
      period: { en: "2025.09", zh: "2025.09" },
      affiliation: {
        en: "2025 CUMCM (Higher Education Press Cup)",
        zh: "高教社杯 · 2025 年全国大学生数学建模竞赛"
      },
      role: { en: "Lead Programmer & Co-Modeler", zh: "编程手 · 辅助建模" },
      title: {
        en: "Nonlinear Risk-Minimizing Clinical Timing Optimization & Imbalanced Anomaly Detection",
        zh: "无创产前基因检测的非线性风险最小化时点优化与不平衡异常检测"
      },
      summary: {
        en: "Combines multi-tier BMI breakpoint GAMM (R² = 0.844, Monte Carlo σ = 0.2 wk) with SMOTE-balanced PR-calibrated anomaly detection (ROC-AUC = 0.7974, Recall = 90.10%) in an automated Python pipeline.",
        zh: "结合多级 BMI 断点搜索与 GAMM 求解最优检测窗口（R² = 0.844，蒙特卡洛 σ = 0.2 周），并基于 SMOTE 与 PR 曲线调优实现高召回异常检测（Recall 90.10%）。"
      },
      metrics: [
        { label: { en: "GAMM Fit", zh: "GAMM 拟合度" }, value: "R² = 0.844" },
        { label: { en: "1,000× MC Noise", zh: "千次误差模拟" }, value: "σ = 0.2 wk" },
        { label: { en: "Anomaly AUC", zh: "异常检测 AUC" }, value: "0.7974" },
        { label: { en: "High Recall", zh: "异常召回率" }, value: "90.10%" }
      ],
      diagramKey: "nipt-modeling",
      figureCaption: {
        en: "Dual-track clinical modeling pipeline: nonlinear GAMM timing optimization with Monte Carlo robustness verification and SMOTE-calibrated anomaly detection.",
        zh: "双轨临床建模流水线：左轨为非线性回归与 GAMM 分层时点优化（含千次蒙特卡洛验证），右轨为 SMOTE 均衡采样与 PR 阈值异常检测。"
      },
      problem: {
        en: "Clinical timing for non-invasive prenatal testing (NIPT) exhibits nonlinear dependence on maternal BMI and gestational age, where early testing risks insufficient signal and late testing elevates clinical risk. Simultaneously, abnormal cases represent only 11% of records (67/605), causing standard classifiers to miss critical anomalies.",
        zh: "无创产前基因检测（NIPT）的临床最佳检测时点受孕妇 BMI 与孕周非线性耦合影响，过早检测信号不足、过晚则临床风险陡增；同时异常样本仅占 11%（67/605），常规分类器极易出现高漏检风险。"
      },
      method: {
        en: [
          "Cleaned and Z-score standardized 976 clinical records; escalated from multiple linear regression (R² = 0.335, p < 0.001) to a 100-tree Random Forest (test R² = 0.5642, MSE = 0.4692).",
          "Designed risk-minimizing breakpoint search for multi-tier BMI stratification and fitted a Generalized Additive Mixed Model (GAMM) with multi-factor interactions, lifting R² from 0.794 to 0.844.",
          "Validated window robustness via 1,000 Monte Carlo perturbations (±2.0% measurement noise), confirming timing standard deviation of only 0.2 weeks.",
          "Addressed 11% class imbalance via SMOTE oversampling to 1:1 (674 samples), significance screening, Logistic Regression (ROC-AUC = 0.7974), and PR-curve threshold calibration (0.31) achieving 90.10% Recall and 63.64% Precision."
        ],
        zh: [
          "完成 976 条临床样本清洗与 Z-score 标准化；模型由多元线性回归（R² = 0.335, p < 0.001）升级至 100 棵树随机森林（测试集 R² = 0.5642, MSE = 0.4692）。",
          "设计风险最小化断点搜索实现多级 BMI 分组，并构建引入多因素交互的广义加性混合模型（GAMM），将拟合优度 R² 由 0.794 提升至 0.844。",
          "执行 1,000 次 ±2.0% 测量误差蒙特卡洛模拟验证鲁棒性，最优推荐时点标准差仅 0.2 周。",
          "针对 11% 不平衡异常样本（67/605）实施 SMOTE 1:1 过采样（674 条），结合显著性筛选、Logistic 回归（ROC-AUC = 0.7974）与 PR 曲线阈值调优（0.31），取得 90.10% Recall 与 63.64% Precision。"
        ]
      },
      evaluation: {
        en: [
          "Packaged an end-to-end automated Python pipeline covering preprocessing, modeling, Monte Carlo robustness sweeps, and publication-ready visualizations.",
          "Awarded Beijing Second Prize in the 2025 Contemporary Undergraduate Mathematical Contest in Modeling (CUMCM)."
        ],
        zh: [
          "工程沉淀为覆盖数据清洗、建模优化、误差模拟与可视化的端到端 Python 自动化流水线。",
          "支撑完整方案论证，获 2025 年全国大学生数学建模竞赛（高教社杯）北京市二等奖。"
        ]
      },
      tags: ["Python", "GAMM", "Random Forest", "SMOTE", "Monte Carlo", "Scikit-learn"],
      links: {},
      bibtex: ""
    },

    {
      id: "ai4psyc-multimodal",
      featured: false,
      category: "ai4x",
      status: { en: "Completed · Lead", zh: "已结项 · 项目负责" },
      period: { en: "2024.11 – 2025.09", zh: "2024.11 - 2025.09" },
      affiliation: {
        en: "Mingli College Innovation Lab, RUC · AI4PSYC",
        zh: "中国人民大学明理书院创新实验室 · AI4PSYC"
      },
      role: { en: "Project Lead", zh: "项目负责人" },
      title: {
        en: "Objective AI-Driven Psychological Assessment & Multimodal Fusion Framework",
        zh: "AI 驱动的心理测评客观化流程与多模态心理数据融合分析框架"
      },
      summary: {
        en: "End-to-end interdisciplinary framework combining pretrained language models on open-ended interview text with cross-modal attention fusion over speech and physiological signals.",
        zh: "跨学科设计“问卷/访谈采集 → 文本表征量化 → 模型评估”客观化流程，并探索文本、语音与生理信号的跨模态注意力融合与特征对齐。"
      },
      metrics: [
        { label: { en: "Modalities", zh: "融合模态" }, value: { en: "Text · Audio · Physio", zh: "文本 · 语音 · 生理" } },
        { label: { en: "Fusion Design", zh: "融合机制" }, value: { en: "Cross-Modal Attn", zh: "跨模态注意力" } },
        { label: { en: "Role", zh: "承担角色" }, value: { en: "Project Lead", zh: "项目负责人" } }
      ],
      diagramKey: "ai4psyc-fusion",
      figureCaption: {
        en: "End-to-end AI4PSYC architecture integrating open-ended text representation learning with cross-modal attention alignment across speech and physiological streams.",
        zh: "AI4PSYC 多模态架构：将预训练语言模型开放文本量化与语音、生理信号跨模态特征对齐统一至可解释心理状态评估框架。"
      },
      problem: {
        en: "Conventional psychological assessments rely heavily on self-report scales and subjective clinician interpretation, resulting in response bias, limited scalability, and inconsistent quantitative baselines across cohorts.",
        zh: "传统心理测评高度依赖自评量表与主观经验判读，易受作答偏差影响，且难以形成可扩展、统一口径的可解释量化指标。"
      },
      method: {
        en: [
          "Led an interdisciplinary AI + Psychology team to formulate an end-to-end \"Questionnaire/Interview Collection → Text Representation Quantification → Model Evaluation\" workflow.",
          "Applied pretrained language models to open-ended interview transcripts for representation learning and interpretable label quantification.",
          "Defined multi-source collection, cleaning, and training protocols across text, speech, and physiological signals.",
          "Explored cross-modal attention fusion and feature alignment architectures for psychological state recognition while unifying experimental evaluation rubrics across disciplines."
        ],
        zh: [
          "统筹 AI + 心理学跨学科团队完成场景调研与技术路线凝练，设计“问卷/访谈采集 → 文本表征量化 → 模型评估”端到端研究框架。",
          "结合预训练语言模型对开放式文本开展表征学习与标签量化，推动主观描述向可解释客观指标转化。",
          "围绕文本、语音及生理信号多源数据制定统一采集清洗规范与训练流程。",
          "探索跨模态注意力融合与特征对齐在心理状态识别中的建模路径，并统一跨专业实验设计与量化评估口径。"
        ]
      },
      evaluation: {
        en: [
          "Delivered unified multimodal data governance specs, technical feasibility reviews, and standardized quantitative assessment protocols supporting collaborative R&D.",
          "Established an extensible interdisciplinary research blueprint bridging NLP representation learning and affective/physiological computing."
        ],
        zh: [
          "完成多模态数据治理规范、技术可行性评审及统一量化口径沉淀，保障跨专业团队高效协同推进。",
          "形成衔接自然语言表征学习与多模态情感/生理计算的跨学科研究蓝图。"
        ]
      },
      tags: ["NLP", "Pretrained LMs", "Multimodal Fusion", "Cross-Modal Attention", "AI4X"],
      links: {},
      bibtex: ""
    }
  ]
};
