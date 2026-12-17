(function () {
  const STORAGE_KEY = "hualiday_portfolio_demo_v4";

  function todayStr(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86400000);
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);
  }

  function isoStr(offsetHours = 0) {
    return new Date(Date.now() + offsetHours * 3600000).toISOString();
  }

  const DEMO_PAINTINGS = [
    {
      id: 16571,
      title: "Arrival of the Normandy Train, Gare Saint-Lazare",
      artist: "Claude Monet",
      year: "1877",
      imageUrl: "./daily-art/16571.jpg",
      sourceUrl: "https://www.artic.edu/artworks/16571",
      museum: "芝加哥艺术博物馆",
      image_id: "0f1cc0e0-e42e-be16-3f71-2022da38cb93",
      is_public_domain: true,
      artwork_type: "Painting",
      medium: "Oil on canvas",
      alt: "Arrival of the Normandy Train, Gare Saint-Lazare by Claude Monet, 1877.",
    },
    {
      id: 27992,
      title: "A Sunday on La Grande Jatte — 1884",
      artist: "Georges Seurat",
      year: "1884–1886",
      imageUrl: "./daily-art/27992.jpg",
      sourceUrl: "https://www.artic.edu/artworks/27992",
      museum: "芝加哥艺术博物馆",
      image_id: "2d484387-2509-5e8e-2c43-22f9981972eb",
      is_public_domain: true,
      artwork_type: "Painting",
      medium: "Oil on canvas",
      alt: "A Sunday on La Grande Jatte by Georges Seurat.",
    },
    {
      id: 100342,
      title: "Saint Francis",
      artist: "Peter Paul Rubens",
      year: "c. 1615",
      imageUrl: "./daily-art/100342.jpg",
      sourceUrl: "https://www.artic.edu/artworks/100342",
      museum: "芝加哥艺术博物馆",
      image_id: "fa4dd0f2-382c-076c-ff20-c59a2774400c",
      is_public_domain: true,
      artwork_type: "Painting",
      medium: "Oil on panel",
      alt: "Saint Francis by Peter Paul Rubens.",
    },
  ];

  const DEMO_QUOTES = [
    {
      text: "真正好的工具应当像画室里的自然光——安静地照亮思绪，而不是喧宾夺主。",
      author: "Hualiday 产品手记",
      source: "画里 · 策展演示版",
      url: "",
      original: "Good tools feel like natural light in a studio.",
    },
    {
      text: "艺术让人感知细微的情绪波动，而结构化的记录让灵感沉淀为可复用的判断。",
      author: "陈怡霖 · Demo 策展样本",
      source: "Vibe Coding 50+ 迭代实录",
      url: "",
      original: "",
    },
  ];

  function createSeedState() {
    const t0 = todayStr(0);
    const t1 = todayStr(-1);
    const t2 = todayStr(-2);
    const topicWorkId = "demo-topic-work-1";
    const topicResearchId = "demo-topic-research-1";
    const entry1Id = "demo-entry-1";
    const entry2Id = "demo-entry-2";
    const entry3Id = "demo-entry-3";

    const briefingTextToday = [
      "## AI",
      "### 1. 编程 Agent 竞争焦点转向外层 Harness 体验",
      "随着各家底层旗舰模型能力趋近，TRAE、Codex、Claude Code 等编程产品正在把核心差异点放在外层运行框架：自动快照回滚、前置规格澄清与仓库级上下文缓存（Context Caching）成为留住非技术创作者（Vibe Coder）的关键。",
      "### 2. AI 搜索与 RAG 精排下的品牌内容结构化趋势",
      "在无品牌词自然提问中，结构化参数对比与真实痛点实测比纯情绪种草更易进入 RAG 精排 Top 5，内容运营正在从“关键词堆砌”升级为“切片友好型（Chunking-friendly）信源建设”。",
      "",
      "## 互联网",
      "### 1. 出海效率工具订阅定价：周卡与年卡的双锚点博弈",
      "面向海外高流动性学习人群的订阅产品普遍放弃中间包月档，通过“短周期周卡承接即时痛点 + 高折扣年卡锁住全年生命周期”组合，平衡单用户边际算力成本与现金流。",
      "",
      "## 国际新闻",
      "### 1. 芝加哥艺术博物馆公有领域高清数字馆藏持续扩容",
      "Art Institute of Chicago 开放的公有领域 API 已覆盖数万件高清经典画作，为消费级应用提供了零版权风险的高级美学策展素材。",
      "",
      "## 影视",
      "### 1. 视听叙事节奏如何迁移到消费级 AI 产品交互",
      "克制的留白、清晰的情绪起承转合与减少高饱和弹窗打扰，正成为新一代效率与陪伴类产品提升次日留存的隐性护城河。",
    ].join("\n");

    return {
      records: [
        {
          id: "demo-rec-task-1",
          kind: "task",
          date: t0,
          title: "整理《运营中台》与《Hualiday · 画里》免登录作品集 Demo",
          body: "验证两款作品在桌面与手机端的交互体验，确保零报错直开。",
          quadrant: 1,
          done: 1,
          time: "10:30",
          original: "",
          created: isoStr(-5),
          revision: 1,
          updated_at: isoStr(-3),
          deleted_at: null,
        },
        {
          id: "demo-rec-task-2",
          kind: "task",
          date: t0,
          title: "打磨面向字节 TRAE / Kimi / 智谱的定制版投递简历",
          body: "聚焦海外 C 端订阅工具增长、GEO 无品牌词评测与 Vibe Coding 落地成果。",
          quadrant: 1,
          done: 0,
          time: "15:00",
          original: "",
          created: isoStr(-4),
          revision: 1,
          updated_at: isoStr(-2),
          deleted_at: null,
        },
        {
          id: "demo-rec-task-3",
          kind: "task",
          date: t0,
          title: "复盘 C 端效率订阅产品的试用卡点与退款率护栏指标",
          body: "",
          quadrant: 2,
          done: 0,
          time: "18:30",
          original: "",
          created: isoStr(-3),
          revision: 1,
          updated_at: isoStr(-1),
          deleted_at: null,
        },
        {
          id: "demo-rec-task-4",
          kind: "task",
          date: t0,
          title: "整理芝加哥艺术博物馆公有领域馆藏新图到画廊素材池",
          body: "",
          quadrant: 3,
          done: 0,
          time: "20:00",
          original: "",
          created: isoStr(-2),
          revision: 1,
          updated_at: isoStr(-1),
          deleted_at: null,
        },
        {
          id: "demo-rec-event-1",
          kind: "event",
          date: t0,
          title: "AI 产品作品集联调与浏览器真机走查",
          body: "检查首页、运营中台与画里全量模块。",
          quadrant: 0,
          done: 1,
          time: "14:00",
          original: "",
          created: isoStr(-4),
          revision: 1,
          updated_at: isoStr(-2),
          deleted_at: null,
        },
        {
          id: "demo-rec-event-2",
          kind: "event",
          date: t0,
          title: "商业化与增长面试题复盘（定价与 A/B 实验）",
          body: "梳理周三营收峰值归因与护栏指标框架。",
          quadrant: 0,
          done: 0,
          time: "19:30",
          original: "",
          created: isoStr(-3),
          revision: 1,
          updated_at: isoStr(-1),
          deleted_at: null,
        },
        {
          id: "demo-rec-diary-1",
          kind: "diary",
          date: t0,
          title: "关于“非技术背景也能做出完整产品”的一点记录",
          body: "从最初画草图到迭代超过 50 个版本，最大的收获不是背会了多少代码语法，而是学会了像产品经理一样拆解状态机：离线备份怎么不丢数据、长上下文截断怎么防污染、以及怎么让每天打开 App 的第一眼都能被一幅静谧的名画接住情绪。\n\n（提示：本页为求职演示沙盒，所有记录均为脱敏策展样例，您可以自由新建、编辑或体验“今日心画”与“我的项目”，更改会实时保存在当前浏览器本地。）",
          quadrant: 0,
          done: 0,
          time: "11:20",
          original: "",
          created: isoStr(-3),
          revision: 1,
          updated_at: isoStr(-3),
          deleted_at: null,
        },
        {
          id: "demo-rec-diary-2",
          kind: "diary",
          date: t1,
          title: "看展后的色彩与界面节奏灵感",
          body: "莫奈《圣拉扎尔火车站》里蒸汽灰蓝与暖米白的过渡非常适合作为长时间书写界面的纸面底色。减少高饱和弹窗，把交互反馈做得克制而有温度，反而更能留住每天愿意打开记录的深度用户。",
          quadrant: 0,
          done: 0,
          time: "21:10",
          original: "",
          created: isoStr(-26),
          revision: 1,
          updated_at: isoStr(-26),
          deleted_at: null,
        },
        {
          id: "demo-rec-note-1",
          kind: "note",
          date: t2,
          title: "AI 产品体验笔记：为什么“可控感”比“全自动”更重要",
          body: "无论是日常记录还是 AI 编程，用户最怕的不是慢一点，而是“不知道系统现在卡在哪、改坏了能不能一键撤回”。给每个关键动作加上清晰反馈和回滚安全网，信任感会立刻上一个台阶。",
          quadrant: 0,
          done: 0,
          time: "16:40",
          original: "",
          created: isoStr(-50),
          revision: 1,
          updated_at: isoStr(-50),
          deleted_at: null,
        },
        {
          id: "demo-rec-book-1",
          kind: "book",
          date: t1,
          title: "《增长黑客》与订阅制商业化笔记",
          body: JSON.stringify({
            author: "肖恩·埃利斯",
            status: "在读",
            progress: "65%",
            takeaway: "真正的增长不是买来一次性流量，而是帮用户在 72 小时内稳定触发 Aha Moment，并守住退款率与毛利护栏。",
            quotes: ["留存是增长的地基，没有留存的拉新只是漏水的桶。"],
          }),
          quadrant: 0,
          done: 0,
          time: "",
          original: "",
          created: isoStr(-30),
          revision: 1,
          updated_at: isoStr(-30),
          deleted_at: null,
        },
      ],
      projects: {
        version: 1,
        revision: 2,
        topics: [
          {
            id: topicWorkId,
            partition: "实习",
            title: "C 端工具与 AI 产品商业化增长观察",
            question: "如何打通前端内容种草、GEO 搜索心智与后端订阅留存的全链路闭环？",
            status: "成形",
            createdAt: isoStr(-72),
          },
          {
            id: topicResearchId,
            partition: "科研",
            title: "生成式 AI 时代的视听叙事与交互体验设计",
            question: "编导视听语言与策展审美如何迁移到个人效率与情绪类 AI 产品交互中？",
            status: "观察中",
            createdAt: isoStr(-96),
          },
        ],
        entries: [
          {
            id: entry1Id,
            topicId: topicWorkId,
            content: "在 10 题无品牌词 GEO 评测中，结构化对比段落比纯情绪种草帖更容易在 RAG 精排阶段被高权重引用（豆包提及率 83% vs DeepSeek 69%）。",
            source: "每日简报·AI",
            kind: "现象",
            experience: "",
            soWhat: "内容运营必须兼顾人类阅读钩子与大模型切片（Chunking）友好度。",
            createdAt: isoStr(-48),
          },
          {
            id: entry2Id,
            topicId: topicWorkId,
            content: "负责有道留学听课宝小红书增长与达人投放，搭建用户洞察与无品牌词 GEO Skill，并复盘周一领试用、周三付费峰值结构。",
            source: "工作片段",
            kind: "我的经历",
            experience: "网易·增长产品实习生",
            soWhat: "高互动泛流量并不等于高付费转化，需结合搜索组件链路与后端订阅留存动态调整预算。",
            did: "设计 10 题无品牌词 GEO 评测与 Signal-Boundary-Decision 洞察框架",
            result: "沉淀可复用的内容运营中台与跨端模糊归因复盘体系",
            interview: "面向 Kimi 增长、字节 TRAE 与智谱 AI PM 的核心案例",
            phenomenonIds: [entry1Id],
            createdAt: isoStr(-36),
          },
          {
            id: entry3Id,
            topicId: topicWorkId,
            content: "AI 工具产品的定价不仅取决于用户心理预期，更受无物理上限的推理 Token 边际成本约束，需采用“基础席位 + 额度分层 + 缓存路由降本”组合。",
            source: "自己的想法",
            kind: "我的判断",
            experience: "",
            soWhat: "",
            createdAt: isoStr(-24),
          },
        ],
        questions: [
          {
            id: "demo-q-1",
            topicId: topicWorkId,
            description: "当海外工具 App 面临 iOS 跨端归因断层时，如何用同比/环比与波峰对齐验证小红书投放真实增量？",
            method: "历史基线对照 + 渠道预算梯度测试",
            status: "待验证",
            findings: "结合搜索组件点击率与周一/周三订阅波峰对齐，可有效剔除高互动低转化的伪爆文。",
            createdAt: isoStr(-40),
          },
        ],
        judgments: [
          {
            id: "demo-j-1",
            topicId: topicWorkId,
            conclusion: "AI 工具产品的定价不仅取决于用户心理预期，更受无物理上限的推理 Token 边际成本约束，需采用“基础席位 + 额度分层 + 缓存路由降本”组合。",
            evidenceIds: [entry1Id, entry2Id],
            confidence: "强",
            createdAt: isoStr(-24),
            entryId: entry3Id,
          },
        ],
        outcomes: [],
        papers: [
          {
            id: "demo-paper-1",
            topicId: topicResearchId,
            title: "Human-AI Co-Creation and Aesthetic Agency in Creative Tools",
            authors: "Demo Reading Note",
            year: "2025",
            source: "CHI / 交互设计观察",
            question: "非技术创作者在多轮 AI 协作中如何保持审美主导权与可控感？",
            methods: "原型迭代与行为日志分析",
            conclusion: "可视化快照回滚与克制的视觉反馈显著降低创作者的挫败流失率。",
            insights: "直接呼应 Hualiday 50+ 版迭代中的纸面配色与状态机设计。",
            limitations: "样本集中在个人创作场景。",
            relation: "支撑交互美学研究主线",
            status: "已读",
            createdAt: isoStr(-60),
          },
        ],
        opinions: [],
        researchTopics: [],
        paperIssues: [],
        settings: { strongThreshold: 3 },
      },
      briefings: {
        sourceTitle: "每日策展简报（演示版）",
        sourceThreadId: "demo-briefing-thread",
        syncedAt: isoStr(-1),
        issues: [
          {
            id: "demo-brief-today",
            date: t0,
            text: briefingTextToday,
            sourceType: "demo",
            sourceThreadId: "demo-briefing-thread",
            sourceMessageIds: [],
            originalText: briefingTextToday,
            originalMessages: [],
          },
        ],
      },
      clips: [],
      dailyIndex: 0,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.records) && parsed.projects) {
          return parsed;
        }
      }
    } catch (_) {}
    const seed = createSeedState();
    saveState(seed);
    return seed;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  window.__HUALIDAY_RESET_DEMO__ = function () {
    const seed = createSeedState();
    saveState(seed);
    window.location.reload();
  };

  const nativeFetch = window.fetch.bind(window);

  window.fetch = async function (input, init) {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    let pathname = rawUrl;
    try {
      pathname = new URL(rawUrl, window.location.href).pathname;
    } catch (_) {}

    const isExternal = /^https?:\/\//i.test(rawUrl) && !rawUrl.startsWith(window.location.origin);
    if (isExternal || !pathname.includes("/api/")) {
      return nativeFetch(input, init);
    }

    const apiPath = pathname.slice(pathname.indexOf("/api/"));
    const method = ((init && init.method) || "GET").toUpperCase();
    const state = loadState();

    if (apiPath === "/api/health") {
      return jsonResponse({ app: "hualiday-web-demo", mode: "interactive-demo", readOnly: false });
    }

    if (apiPath === "/api/backup") {
      return jsonResponse({ readOnly: false, available: true, mode: "local-demo", syncedAt: isoStr(0) });
    }

    if (apiPath === "/api/diary") {
      return jsonResponse({ app: "hualiri", mode: "demo", readOnly: false });
    }

    if (apiPath === "/api/daily") {
      if (method === "POST") {
        state.dailyIndex = (state.dailyIndex + 1) % DEMO_PAINTINGS.length;
        saveState(state);
      }
      const pIdx = state.dailyIndex % DEMO_PAINTINGS.length;
      const qIdx = state.dailyIndex % DEMO_QUOTES.length;
      return jsonResponse({
        date: todayStr(0),
        quote: DEMO_QUOTES[qIdx],
        painting: DEMO_PAINTINGS[pIdx],
        quoteRemaining: 5,
        paintingRemaining: 5,
      });
    }

    if (apiPath === "/api/briefing") {
      return jsonResponse(state.briefings);
    }

    if (apiPath === "/api/records") {
      if (method === "GET") {
        const list = state.records
          .filter((r) => !r.deleted_at)
          .sort((a, b) => (b.date || "").localeCompare(a.date || "") || (a.time || "").localeCompare(b.time || "") || (b.created || "").localeCompare(a.created || ""));
        return jsonResponse(list);
      }
      if (method === "POST") {
        const body = init && init.body ? JSON.parse(init.body) : {};
        const now = isoStr(0);
        const idx = state.records.findIndex((r) => r.id === body.id);
        let saved;
        if (idx >= 0) {
          saved = {
            ...state.records[idx],
            ...body,
            revision: (state.records[idx].revision || 0) + 1,
            updated_at: now,
            deleted_at: null,
          };
          state.records[idx] = saved;
        } else {
          saved = {
            id: body.id || (crypto.randomUUID ? crypto.randomUUID() : "demo-" + Date.now()),
            kind: body.kind || "diary",
            date: body.date || todayStr(0),
            title: body.title || "",
            body: body.body || "",
            quadrant: Number.isInteger(body.quadrant) ? body.quadrant : 0,
            done: body.done ? 1 : 0,
            time: body.time || "",
            original: body.original || "",
            created: body.created || now,
            revision: 1,
            updated_at: now,
            deleted_at: null,
          };
          state.records.unshift(saved);
        }
        saveState(state);
        return jsonResponse({ ok: true, record: saved, ...saved });
      }
      if (method === "DELETE") {
        const body = init && init.body ? JSON.parse(init.body) : {};
        const idx = state.records.findIndex((r) => r.id === body.id);
        if (idx >= 0) {
          state.records[idx].deleted_at = isoStr(0);
          state.records[idx].revision = (state.records[idx].revision || 0) + 1;
          saveState(state);
        }
        return jsonResponse({ ok: true, id: body.id });
      }
    }

    if (apiPath === "/api/projects") {
      if (method === "GET") {
        return jsonResponse(state.projects);
      }
      if (method === "POST") {
        const body = init && init.body ? JSON.parse(init.body) : {};
        const nextDoc = body.document || body;
        nextDoc.version = 1;
        nextDoc.revision = (state.projects.revision || 0) + 1;
        state.projects = nextDoc;
        saveState(state);
        return jsonResponse(nextDoc);
      }
    }

    if (apiPath === "/api/clips" || apiPath.startsWith("/api/clips/")) {
      if (method === "GET" && apiPath === "/api/clips") {
        return jsonResponse(state.clips || []);
      }
      if (method === "DELETE") {
        return jsonResponse({ ok: true });
      }
      return jsonResponse({ error: "在线演示版暂不上传云端语音文件，请在 macOS 桌面端体验本地语音转写。" }, 400);
    }

    return jsonResponse({ error: "演示模式未实现该接口" }, 404);
  };
})();
