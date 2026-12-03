window.SELECTED_PUBLICATIONS = [
  {
    id: "online-draft-cotrain-2026",
    venue: "arXiv 2026",
    year: 2026,
    highlight: true,
    title: "Online Draft Co-Training for Speculative Decoding in Large-Scale, Long-Context RL Post-Training",
    authors: [
      { name: "Zili Wang" },
      { name: "Zhaopeng Qiu", me: true },
      { name: "Yuekai Zhang" },
      { name: "Shuang Yu" },
      { name: "Seonjin Na" },
      { name: "Hayate Iso" },
      { name: "Junjie Lai" }
    ],
    url: "https://arxiv.org/abs/2609.07108",
    insight: "Solves branch-attention context parallelism and cross-stage pipeline feature transport for online draft co-training in <strong>NeMo-RL</strong>, achieving <strong>1.48–2.25× rollout</strong> and <strong>1.19–1.88× end-to-end speedups</strong> up to <strong>122B</strong> models and <strong>256K</strong> context.",
    impact: "NeMo-RL",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2609.07108" },
      { label: "Code", url: "https://github.com/NVIDIA-NeMo/RL/issues/3698" }
    ]
  },
  {
    id: "fp8-rl-2026",
    venue: "arXiv 2026",
    year: 2026,
    highlight: true,
    title: "FP8-RL: A Practical and Stable Low-Precision Stack for LLM Reinforcement Learning",
    authors: [
      { name: "Zhaopeng Qiu", me: true },
      { name: "Shuang Yu" },
      { name: "Jingqi Zhang" },
      { name: "Shuai Zhang" },
      { name: "Xue Huang" },
      { name: "Jingyi Yang" },
      { name: "Junjie Lai" }
    ],
    url: "https://arxiv.org/abs/2601.18150",
    insight: "End-to-end FP8 rollout stack (blockwise W8A8, recalibrated FP8 KV-cache, and token-level IS mismatch correction) in <strong>veRL</strong> across FSDP/Megatron-LM and vLLM/SGLang, delivering <strong>up to 44% rollout throughput gain</strong> on dense and MoE models with BF16-level RL stability.",
    impact: "veRL Ecosystem",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2601.18150" }
    ]
  },
  {
    id: "kdd25-reasoning-tutorial",
    venue: "KDD 2025",
    year: 2025,
    highlight: true,
    title: "Practical Guidance and Tutorial on Incentivizing Reasoning in LLMs using Distillation and Reinforcement Learning",
    authors: [
      { name: "Zhaopeng Qiu", me: true },
      { name: "Jingqi Zhang" },
      { name: "Shuang Yu" },
      { name: "Shuai Zhang" },
      { name: "Junjie Lai" }
    ],
    url: "https://doi.org/10.1145/3711896.3737602",
    insight: "Hands-on KDD 2025 tutorial bridging post-training algorithms and large-scale GPU system recipes for training reasoning LLMs via distillation and reinforcement learning.",
    impact: "KDD Tutorial",
    links: [
      { label: "ACM DL", url: "https://doi.org/10.1145/3711896.3737602" }
    ]
  },
  {
    id: "fcs25-gen-job-rec",
    venue: "FCS 2025",
    year: 2025,
    highlight: false,
    title: "Exploiting Large Language Model with Reinforcement Learning for Generative Job Recommendations",
    authors: [
      { name: "Zhi Zheng", intern: true, equal: true },
      { name: "Zhaopeng Qiu", me: true, equal: true },
      { name: "Chen Zhu" },
      { name: "Xiao Hu" },
      { name: "Likang Wu", intern: true },
      { name: "Yang Song" },
      { name: "Hengshu Zhu" },
      { name: "Hui Xiong" }
    ],
    url: "https://doi.org/10.1007/s11704-025-40843-1",
    insight: "Early work introducing <strong>SFT + PPO reinforcement learning (GIRL)</strong> to align generative LLM job recommendations with bilateral recruiter feedback, removing reliance on a fixed candidate pool.",
    impact: "130+ Citations",
    links: [
      { label: "Paper", url: "https://doi.org/10.1007/s11704-025-40843-1" },
      { label: "arXiv", url: "https://arxiv.org/abs/2307.02157" }
    ]
  },
  {
    id: "wwwj24-llm4rec-survey",
    venue: "WWWJ 2024",
    year: 2024,
    highlight: false,
    title: "A Survey on Large Language Models for Recommendation",
    authors: [
      { name: "Likang Wu", intern: true, equal: true },
      { name: "Zhi Zheng", intern: true, equal: true },
      { name: "Zhaopeng Qiu", me: true, equal: true },
      { name: "Hao Wang" },
      { name: "Hongchao Gu" },
      { name: "Tingjia Shen" },
      { name: "Chuan Qin" },
      { name: "Chen Zhu" },
      { name: "Hengshu Zhu" },
      { name: "Qi Liu" },
      { name: "Hui Xiong" },
      { name: "Enhong Chen" }
    ],
    url: "https://link.springer.com/article/10.1007/s11280-024-01291-2",
    insight: "Foundational survey systematically establishing the <strong>Discriminative vs. Generative LLM4Rec</strong> taxonomy; widely cited reference across academia and industry.",
    impact: "1,200+ Citations",
    links: [
      { label: "Paper", url: "https://link.springer.com/article/10.1007/s11280-024-01291-2" },
      { label: "arXiv", url: "https://arxiv.org/abs/2305.19860" },
      { label: "GitHub", url: "https://github.com/WLiK/LLM4Rec" }
    ]
  },
  {
    id: "aaai24-llm-graph-job",
    venue: "AAAI 2024",
    year: 2024,
    highlight: false,
    title: "Exploring Large Language Model for Graph Data Understanding in Online Job Recommendations",
    authors: [
      { name: "Likang Wu", intern: true },
      { name: "Zhaopeng Qiu", me: true },
      { name: "Zhi Zheng", intern: true },
      { name: "Hengshu Zhu" },
      { name: "Enhong Chen" }
    ],
    url: "https://doi.org/10.1609/aaai.v38i8.28769",
    insight: "First meta-path prompt constructor with path augmentation (<strong>GLRec</strong>) enabling LLMs to comprehend heterogeneous user-job behavior graphs and generalize to out-of-distribution scenarios.",
    impact: "180+ Citations",
    links: [
      { label: "Paper", url: "https://doi.org/10.1609/aaai.v38i8.28769" },
      { label: "arXiv", url: "https://arxiv.org/abs/2307.05722" },
      { label: "Code", url: "https://github.com/WLiK/GLRec" }
    ]
  },
  {
    id: "www22-med-rec",
    venue: "WWW 2022",
    year: 2022,
    highlight: false,
    title: "Conditional Generation Net for Medication Recommendation",
    authors: [
      { name: "Rui Wu", intern: true },
      { name: "Zhaopeng Qiu", me: true },
      { name: "Jiacheng Jiang" },
      { name: "Guilin Qi" },
      { name: "Xian Wu" }
    ],
    url: "https://doi.org/10.1145/3485447.3511936",
    insight: "Reframes clinical medication recommendation from multi-label classification into conditional generation (<strong>COGNet</strong>) with a doctor-like copy-or-predict mechanism over patient history.",
    impact: "190+ Citations",
    links: [
      { label: "Paper", url: "https://doi.org/10.1145/3485447.3511936" },
      { label: "arXiv", url: "https://arxiv.org/abs/2202.06588" }
    ]
  },
  {
    id: "aaai21-ubert",
    venue: "AAAI 2021",
    year: 2021,
    highlight: false,
    title: "U-BERT: Pre-training User Representations for Improved Recommendation",
    authors: [
      { name: "Zhaopeng Qiu", me: true },
      { name: "Xian Wu" },
      { name: "Jingyue Gao", intern: true },
      { name: "Wei Fan" }
    ],
    url: "https://doi.org/10.1609/aaai.v35i5.16557",
    insight: "Pioneering <strong>pre-train &amp; fine-tune</strong> paradigm for universal user representation learning, transferring content-rich behavioral priors to boost cold-start and sparse-domain recommendations.",
    impact: "200+ Citations",
    links: [
      { label: "Paper", url: "https://doi.org/10.1609/aaai.v35i5.16557" },
      { label: "PDF", url: "https://ojs.aaai.org/index.php/AAAI/article/download/16557/16364" }
    ]
  }
];
