// China Regional Civilization Systems · 中国区域文明系统
// Plain JS · template literals throughout for CJK safety

(function () {
  "use strict";

  const root = document.documentElement;
  const LANG_KEY = "crs-lang";
  const THEME_KEY = "crs-theme";

  // ─── Lang / theme ────────────────────────────────────────────────
  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.langSet === lang);
    });
    document.querySelectorAll("[data-en-placeholder]").forEach(el => {
      const v = el.getAttribute(`data-${lang}-placeholder`);
      if (v) el.placeholder = v;
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-toggle button").forEach(b => {
      b.classList.toggle("active", b.dataset.themeSet === theme);
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.addEventListener("click", () => applyLang(b.dataset.langSet));
  });
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.addEventListener("click", () => applyTheme(b.dataset.themeSet));
  });
  try {
    const sl = localStorage.getItem(LANG_KEY); if (sl) applyLang(sl);
    const st = localStorage.getItem(THEME_KEY); if (st) applyTheme(st);
  } catch (_) {}

  // ─── Module 01 · Regions cards ───────────────────────────────────
  const regions = [
    {
      cls: "beijing",
      tagEn: "Political-administrative", tagZh: "政治—行政",
      titleEn: "Beijing-Tianjin-Hebei",
      titleZh: "京津冀",
      subEn: "~110M people · ~12% national GDP",
      subZh: "约 1.1 亿人口 · 占全国 GDP 约 12%",
      bodyEn: `Beijing administers, Tianjin handles bulk port traffic, and Hebei produces steel, cement, and the food that feeds the capital. The cluster is real, but its centrifugal force is weaker than the Yangtze or Pearl — political legitimacy concentrates inward, not outward.`,
      bodyZh: `北京治理,天津承担大宗港运,河北提供钢铁、水泥与首都食粮。集群真实存在,但其离心力弱于长三角或珠三角——政治合法性向内聚拢,而非向外扩散。`,
      stats: [["GDP density", "中等", "中"], ["University density", "highest", "全国最高"], ["External trade", "low share", "低"], ["Migrant share", "high (capital pull)", "高"]]
    },
    {
      cls: "yangtze",
      tagEn: "Commercial-industrial", tagZh: "商业—工业",
      titleEn: "Yangtze River Delta",
      titleZh: "长三角",
      subEn: "~240M people · ~24% national GDP",
      subZh: "约 2.4 亿人口 · 占全国 GDP 约 24%",
      bodyEn: `Anchored by Shanghai, with Suzhou, Hangzhou, Nanjing, Hefei, Ningbo as full peers. The densest manufacturing geography in human history, with China&apos;s most complete capital-and-tech stack. Self-coordinates more than other regions because no single city dominates politically.`,
      bodyZh: `以上海为锚,苏州、杭州、南京、合肥、宁波皆为同级参与者。人类历史上最密集的制造地理,亦为中国最完整的资本-科技堆栈。因无单一城市政治独大,该区自我协调能力高于其他区域。`,
      stats: [["GDP density", "very high", "极高"], ["Container TEU", "world #1 cluster", "全球第一"], ["FDI share", "largest", "最大"], ["Specialization", "broad-spectrum", "广谱"]]
    },
    {
      cls: "pearl",
      tagEn: "Manufacturing-export", tagZh: "制造—出口",
      titleEn: "Pearl River Delta",
      titleZh: "珠三角",
      subEn: "~70M people · ~10% national GDP",
      subZh: "约 7000 万人口 · 占全国 GDP 约 10%",
      bodyEn: `Guangzhou (millennia-old commercial capital), Shenzhen (1980 SEZ that grew faster than any city in history), Dongguan, Foshan, Zhuhai — all fused into a single integrated industrial-financial mesh of about 70 million people. The clearest example in China of a private-sector-led regional economy.`,
      bodyZh: `广州(千年商都)、深圳(1980 年特区,扩张速度超过历史上任何城市)、东莞、佛山、珠海——融为一张约七千万人的产业-金融统一网。是中国最清晰的民营主导型区域经济范例。`,
      stats: [["GDP density", "very high", "极高"], ["Private firm share", "highest in CN", "全国最高"], ["Export intensity", "highest", "最高"], ["Diaspora link", "deep", "深厚"]]
    },
    {
      cls: "shanghai",
      tagEn: "Global financial node", tagZh: "全球金融节点",
      titleEn: "Shanghai",
      titleZh: "上海",
      subEn: "~25M people · global financial center",
      subZh: "约 2500 万人口 · 全球金融中心",
      bodyEn: `Embedded in the Yangtze Delta but also a category of one. China&apos;s primary financial center, primary container port, and the institutional bridge between domestic state economy and global capital. Cosmopolitan because it has been forced to be — first by treaty, then by policy.`,
      bodyZh: `嵌入长三角,但自成一类。中国首要金融中心、首要集装箱港,以及连接国内国家经济与全球资本的制度桥梁。其国际化是被迫习得——先因条约,后因政策。`,
      stats: [["Stock exchange", "SSE + STAR", "上证 + 科创"], ["Container TEU/yr", "~49M", "约 4900 万"], ["FDI HQ count", "highest in CN", "全国最高"], ["Avg education", "very high", "极高"]]
    },
    {
      cls: "hk",
      tagEn: "SAR · cosmopolitan port", tagZh: "特别行政区·都市港",
      titleEn: "Hong Kong",
      titleZh: "香港",
      subEn: "~7.5M people · SAR financial enclave",
      subZh: "约 750 万人口 · 特区金融飞地",
      bodyEn: `A common-law city-state inside a civil-law nation. Smaller and slower-growing than the mainland delta clusters, but carries an institutional load disproportionate to its size: dollar-pegged currency, English-language contracts, a free port, an independent equity exchange. Its role is structurally different from Shanghai&apos;s, even when their finance numbers look similar.`,
      bodyZh: `大陆法系国家内的普通法城邦。规模与增速皆不及大陆三角洲集群,但承载与其体量不成比例的制度负担:挂钩美元的货币、英文合约、自由港、独立证券交易所。其角色在结构上与上海不同,即便金融数据看似相近。`,
      stats: [["Currency peg", "USD", "挂钩美元"], ["Common law", "yes", "普通法"], ["Free port", "yes", "自由港"], ["Stock exchange", "HKEX", "港交所"]]
    }
  ];
  function renderRegions() {
    const host = document.getElementById("regionGrid");
    if (!host) return;
    host.innerHTML = regions.map(r => `
      <div class="region ${r.cls}">
        <div class="region-tag"><span lang="en">${r.tagEn}</span><span lang="zh">${r.tagZh}</span></div>
        <h3><span lang="en">${r.titleEn}</span><span lang="zh">${r.titleZh}</span></h3>
        <div class="sub"><span lang="en">${r.subEn}</span><span lang="zh">${r.subZh}</span></div>
        <p><span lang="en">${r.bodyEn}</span><span lang="zh">${r.bodyZh}</span></p>
        <div class="stat-row">
          ${r.stats.map(s => `<div><span lang="en">${s[0]}</span><span lang="zh">${s[2]}</span><span class="v">${s[1]}</span></div>`).join("")}
        </div>
      </div>
    `).join("");
  }
  renderRegions();

  // ─── Module 02 · Comparison table ────────────────────────────────
  const compRows = [
    ["Dominant employer", "主要雇主",
      "State, party-state organs, SOE HQs", "国家、党政机构、央企总部",
      "Multinational corp HQ, private finance, global trader", "跨国公司总部、民营金融、全球交易商"],
    ["Talent allocation", "人才分配",
      "Rank in administration, academic prestige, policy access", "行政级别、学术声望、政策接触",
      "Deal flow, market share, cross-border fluency", "机会流、市场份额、跨境能力"],
    ["Information environment", "信息环境",
      "Vertical, official channels weighted heavily", "纵向,官方渠道权重高",
      "Lateral, market-driven, more sources weighted", "横向,市场驱动,信息源更多元"],
    ["Risk posture", "风险姿态",
      "Tail-risk averse, signaling-conservative", "尾部风险厌恶、信号保守",
      "Higher tolerance for upside risk", "对上行风险容忍度更高"],
    ["Real estate logic", "房地产逻辑",
      "Hukou + administrative scarcity", "户籍 + 行政稀缺",
      "Trade-flow + finance-density rents", "贸易流 + 金融密度地租"],
    ["External orientation", "对外取向",
      "Statecraft, sovereignty, policy", "治理、主权、政策",
      "Goods, capital, and people flowing across borders", "货、资、人跨境流动"],
    ["Time horizon", "时间视野",
      "Multi-year cycles aligned to plans", "与规划周期对齐的多年周期",
      "Quarterly to multi-year, market-clocked", "季度至多年,市场计时"]
  ];
  function renderCompTable() {
    const tbody = document.querySelector(".comp-table tbody");
    if (!tbody) return;
    tbody.innerHTML = compRows.map(r => `
      <tr>
        <td><span lang="en">${r[0]}</span><span lang="zh">${r[1]}</span></td>
        <td class="col-beijing"><span lang="en">${r[2]}</span><span lang="zh">${r[3]}</span></td>
        <td class="col-yangtze"><span lang="en">${r[4]}</span><span lang="zh">${r[5]}</span></td>
      </tr>
    `).join("");
  }
  renderCompTable();

  // ─── Module 03 · History cards ───────────────────────────────────
  const historyCards = [
    {
      kicker: ["Beijing · 800 yrs of capital", "北京 · 八百年京畿"],
      titleEn: "Yuan, Ming, Qing, PRC — same city",
      titleZh: "元、明、清、共和国——同一城市",
      bodyEn: `Beijing has been the political capital, with one interlude, since the late thirteenth century. That long run shaped land use, water engineering, ritual geography, official institutions, and a deeply embedded administrative class. No other Chinese city carries comparable institutional inertia.`,
      bodyZh: `自十三世纪末起,除短暂插曲外,北京一直是政治首都。这一长期延续塑造了土地利用、水利工程、礼仪地景、官方制度,以及深植的行政阶层。没有任何其他中国城市具备同等程度的制度惯性。`
    },
    {
      kicker: ["Yangtze Delta · 1000 yrs commercial", "长三角 · 千年商业"],
      titleEn: "Grain, silk, tea, ledgers",
      titleZh: "米、丝、茶、账"
,
      bodyEn: `From the Tang onward, the Yangtze Delta was the empire&apos;s economic engine — taxed heavily, productive enough to bear it. Silk, tea, paper, ceramics, finance, and a literate merchant-gentry class formed continuously across centuries. Modern Shanghai inherits that infrastructure, not just its harbor.`,
      bodyZh: `自唐以降,长三角即为帝国的经济引擎——赋税沉重,而生产力足以承受。丝、茶、纸、瓷、金融以及识字的商绅阶层在数百年间持续形成。现代上海继承的是这套基础结构,不仅是港湾。`
    },
    {
      kicker: ["Pearl Delta · diaspora-fed", "珠三角 · 侨乡反哺"],
      titleEn: "South China Sea node, then SEZ",
      titleZh: "南海节点,后为特区",
      bodyEn: `The Pearl Delta has been a maritime trading region since at least the Tang. From the nineteenth century onward, mass emigration to Southeast Asia, North America, and beyond created a remittance-and-network economy that survived even when the mainland was closed. The 1980 SEZ designation activated this latent network at scale.`,
      bodyZh: `珠三角自唐以前即为海上贸易地区。十九世纪以降,大规模移居东南亚、北美形成"侨汇-人脉"经济,即使大陆封闭时期也得以存续。1980 年经济特区设立,大规模激活了这张潜在网络。`
    },
    {
      kicker: ["Shanghai · 1843 → present", "上海 · 1843 至今"],
      titleEn: "Treaty port modernization",
      titleZh: "通商口岸的现代化",
      bodyEn: `Shanghai was forced open in 1843 and rapidly accumulated foreign concessions, customs administration, missionary universities, modern banks, and the country&apos;s first stock exchange. Most of the institutional vocabulary of modern Chinese commerce was invented here. After 1990 it was reactivated, not invented from scratch.`,
      bodyZh: `上海于 1843 年被迫开埠,迅速汇聚租界、海关、教会大学、现代银行与中国首个证券交易所。当代中国商业的大多数制度词汇皆在此发明。1990 年后,它被重新激活——而非从零创造。`
    },
    {
      kicker: ["Hong Kong · 1842 → 1997 → 2047", "香港 · 1842 → 1997 → 2047"],
      titleEn: "Colonial port, hybrid SAR",
      titleZh: "殖民港口,混合特区"
,
      bodyEn: `Britain ran Hong Kong on common law and free-port logic for 150 years. The 1997 handover preserved most of that legal-economic stack under &quot;one country, two systems.&quot; The institutional difference from Shenzhen — only kilometers away — is one of the most concentrated experiments in comparative institutions on Earth.`,
      bodyZh: `英国以普通法与自由港逻辑治理香港 150 年。1997 年回归后,在"一国两制"下保留了大部分法律—经济堆栈。它与仅数公里之外的深圳之间的制度差异,是地球上最浓缩的比较制度实验之一。`
    },
    {
      kicker: ["Reform era · post-1978", "改革时期 · 1978 后"],
      titleEn: "State investment as decisive variable",
      titleZh: "国家投资作为决定性变量"
,
      bodyEn: `Where the state directed early reform investment — coastal SEZs, high-speed rail, fiber backbone — the regional economies that received it scaled fastest. Where it routed less, regions remained slower, regardless of latent talent. Read the regional map today as the cumulative shadow of forty years of investment routing.</p>`,
      bodyZh: `国家在改革早期把投资导向何处——沿海特区、高铁、光纤骨干——所到区域经济便扩张最快;少导处则发展缓慢,无论该地有何潜在人才。今日的区域地图,可视为四十年投资走向的累积阴影。`
    }
  ];
  function renderHistory() {
    const host = document.getElementById("historyCards");
    if (!host) return;
    host.innerHTML = historyCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderHistory();

  // ─── Module 04 · Capital belt cards ──────────────────────────────
  const povertyCards = [
    {
      kicker: ["Geography", "地理"],
      titleEn: "Mountains, not plains",
      titleZh: "群山,而非平原",
      bodyEn: `The counties immediately north and west of Beijing are part of the Yan Mountains — steep, dry, agriculturally marginal. South and east lie better farmland (around Tianjin) but those areas are administratively independent. Most of the Beijing hinterland is structurally similar to other mountain rims: thin soils, scarce water, low carrying capacity.`,
      bodyZh: `北京之北、之西的县属燕山山脉——陡峻、干旱、农业边缘。南、东方有较好农田(天津周边),但行政独立。北京腹地多与其他山区边缘结构相似:土层薄、水源缺、承载力低。`
    },
    {
      kicker: ["Water", "水资源"],
      titleEn: "Water engineered toward the capital",
      titleZh: "水被工程化送往首都",
      bodyEn: `North China is one of the most water-stressed regions on Earth. Reservoirs and the South-North Water Diversion route water to Beijing first; the surrounding countryside operates downstream of the capital&apos;s allocation. This is necessary policy — and a structural constraint on agriculture and industry in the ring.</p>`,
      bodyZh: `华北是全球水资源压力最大地区之一。水库与南水北调首先供给北京,周边乡村处于首都分配的下游。此乃必要政策——同时也是环京农业与工业的结构性约束。`
    },
    {
      kicker: ["Capital extraction", "资本抽取"],
      titleEn: "Talent and capital flow inward",
      titleZh: "人才与资本向心流动",
      bodyEn: `A capital city draws elite talent and SOE headquarters from a wide hinterland. The hinterland gets back fiscal transfers and political stability — but loses the multiplier effects of those headquarters being located locally. The Yangtze and Pearl deltas operate the opposite way: HQs distribute across many cities, multiplying outward.`,
      bodyZh: `首都从广阔腹地吸引顶尖人才与央企总部。腹地得到的是财政转移与政治稳定——但失去这些总部本可在本地产生的乘数效应。长三角与珠三角运作方式相反:总部分布于许多城市,向外乘数。`
    },
    {
      kicker: ["Industrial limits", "产业上限"],
      titleEn: "Why heavy industry was pushed out",
      titleZh: "重工业为何被推出"
,
      bodyEn: `Air-quality, water, and security policies progressively pushed heavy industry — steel, cement, chemicals — out of the immediate Beijing area to nearby Hebei. That capacity stays in the region but accumulates pollution, capital depreciation, and demand-cycle exposure on Hebei&apos;s side of the line, not Beijing&apos;s.`,
      bodyZh: `空气、水与安全政策逐步将重工业——钢铁、水泥、化工——从北京近郊挤至河北。产能仍留区域内,但污染、资本折旧与需求周期波动累积于河北一侧,而非北京一侧。`
    }
  ];
  function renderPoverty() {
    const host = document.getElementById("povertyCards");
    if (!host) return;
    host.innerHTML = povertyCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderPoverty();

  // ─── Module 05 · Maritime cards ──────────────────────────────────
  const maritimeCards = [
    {
      kicker: ["Treaty port lineage", "通商口岸谱系"],
      titleEn: "Forced open, then institutionalized",
      titleZh: "被迫开埠,继而制度化",
      bodyEn: `Both cities were prized open by foreign powers in the nineteenth century and absorbed institutional vocabulary that the rest of the country did not yet possess: marine insurance, joint-stock companies, modern accounting, English-language commercial law, free-port customs. When the rest of China commercialized, it borrowed from this stack.`,
      bodyZh: `两座城市均于十九世纪被列强撬开,吸纳了当时全国其他地方尚未具备的制度词汇:海运保险、股份公司、现代会计、英文商法、自由港关务。当中国其他地方走向商业化时,正是从这套堆栈借词。`
    },
    {
      kicker: ["Diaspora capital", "侨资"],
      titleEn: "The world Chinese economy as backstop",
      titleZh: "世界华人经济作为后盾",
      bodyEn: `Both cities sit in catchments that exported people for over a century — the Cantonese diaspora to Southeast Asia and North America, the Shanghainese diaspora to Hong Kong and Taipei post-1949. When mainland markets reopened in the 1980s, this diaspora&apos;s capital, networks, and managerial knowledge flowed back through these two cities first.`,
      bodyZh: `两座城市的人口腹地皆为百余年来的输出地——粤侨遍及东南亚与北美,沪侨于 1949 年后流向港台。1980 年代大陆市场重启时,这一侨民群体的资本、人脉与管理知识首先经此两市回流。`
    },
    {
      kicker: ["Rule of contract", "契约法治"],
      titleEn: "Why contracts behave differently",
      titleZh: "契约为何运作不同"
,
      bodyEn: `Hong Kong is common-law; Shanghai operates inside civil law but with a long history of foreign-influenced commercial practice. Both have unusually high enforcement reliability for the country, which is why high-stakes deals — IPOs, large mergers, structured finance — gravitate to them rather than to nominally larger cities.`,
      bodyZh: `香港行普通法;上海在大陆法体系内,但具悠久的外来商业实践影响。两者在合同执行可靠性上为全国之最——这是高敏感度交易(IPO、大型并购、结构化融资)倾向于此两市而非名义上更大城市的原因。`
    },
    {
      kicker: ["Cosmopolitan stack", "国际化堆栈"],
      titleEn: "Languages, cuisines, time-zones",
      titleZh: "语言、菜系、时区"
,
      bodyEn: `Cosmopolitanism in these cities is not a slogan; it is a labour-market reality. Trilingual hires, twenty-four-hour deal desks, immigrant neighbourhoods, English-language media, foreign-curriculum schools. Each is a small institution, but together they form the connective tissue that lets global capital actually function locally.`,
      bodyZh: `这些城市的国际化并非口号,而是劳动力市场的现实。三语员工、二十四小时交易席位、移民街区、英文媒体、国际课程学校。每一项都是小制度,但合起来构成让全球资本在本地真正运作的连接组织。`
    }
  ];
  function renderMaritime() {
    const host = document.getElementById("maritimeCards");
    if (!host) return;
    host.innerHTML = maritimeCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderMaritime();

  // ─── Module 06 · Psychology bars ─────────────────────────────────
  const psychDims = [
    { en: "Hierarchy sensitivity", zh: "层级敏感度", values: { beijing: 88, yangtze: 60, pearl: 45, hk: 40 } },
    { en: "Credential weight", zh: "学历权重", values: { beijing: 90, yangtze: 78, pearl: 55, hk: 65 } },
    { en: "Negotiation orientation", zh: "谈判取向", values: { beijing: 50, yangtze: 75, pearl: 90, hk: 92 } },
    { en: "Risk tolerance", zh: "风险容忍", values: { beijing: 40, yangtze: 70, pearl: 85, hk: 80 } },
    { en: "External-language fluency", zh: "外语流畅度", values: { beijing: 55, yangtze: 75, pearl: 65, hk: 95 } },
    { en: "Network reliance (over rules)", zh: "人脉权重", values: { beijing: 78, yangtze: 70, pearl: 78, hk: 50 } },
    { en: "Long-term planning horizon", zh: "长期规划视野", values: { beijing: 80, yangtze: 70, pearl: 60, hk: 65 } }
  ];
  const colors = { beijing: "#c93a3a", yangtze: "#3a9b9b", pearl: "#d65484", hk: "#d4a017" };
  const cityLabels = {
    beijing: ["Beijing", "北京"],
    yangtze: ["Shanghai/Yangtze", "上海/长三角"],
    pearl:   ["Pearl Delta", "珠三角"],
    hk:      ["Hong Kong", "香港"]
  };
  function renderPsych() {
    const host = document.getElementById("psychBars");
    if (!host) return;
    host.innerHTML = psychDims.map(d => `
      <div style="margin-bottom:22px">
        <div style="font-family:var(--display);font-style:italic;font-size:18px;color:var(--ink);margin-bottom:10px">
          <span lang="en">${d.en}</span><span lang="zh">${d.zh}</span>
        </div>
        ${["beijing", "yangtze", "pearl", "hk"].map(k => `
          <div class="row" style="--bar-color:${colors[k]}">
            <div class="label">
              <span class="swatch" style="background:${colors[k]}"></span>
              <span lang="en">${cityLabels[k][0]}</span><span lang="zh">${cityLabels[k][1]}</span>
            </div>
            <div class="meter"><i style="width:${d.values[k]}%"></i></div>
            <div class="v">${d.values[k]}</div>
          </div>
        `).join("")}
      </div>
    `).join("");
  }
  renderPsych();

  // ─── Module 08 · Culture cards ───────────────────────────────────
  const cultureCards = [
    {
      kicker: ["Northern · 北方"],
      titleEn: "Political register",
      titleZh: "政治语调",
      bodyEn: `Mandarin as the standard, official media as the central reference, prestige still pulled toward institutions and credentials. Humor often runs through irony and historical analogy. Aesthetics tend toward weight, scale, monument — partly because the visible architecture of the city is itself monumental.`,
      bodyZh: `普通话为标尺,官方媒体为中心参照,声望仍被制度与学历所吸引。幽默常通过反讽与历史比附运作。审美偏向重量、尺度、纪念性——部分原因是城市自身的可见建筑本身即为纪念性。`
    },
    {
      kicker: ["Jiangnan · 江南"],
      titleEn: "Literati commercial register",
      titleZh: "文士商业语调",
      bodyEn: `A long marriage between scholarly culture and merchant economy. Wu and Shanghainese dialects coexist with standard Mandarin in everyday life. Aesthetics lean toward refinement, garden-scale rather than monument-scale, surface rather than scale. Commerce is read as compatible with cultivation, not opposed to it.`,
      bodyZh: `学术文化与商人经济的长期联姻。吴语与沪语在日常中与普通话并存。审美偏向精致,园林尺度而非纪念尺度,重表面而非体量。商业被视为与修养相容,而非对立。`
    },
    {
      kicker: ["Lingnan · 岭南"],
      titleEn: "Mercantile pragmatic register",
      titleZh: "商贸务实语调"
,
      bodyEn: `Cantonese as a regional lingua franca with high prestige in its own ecosystem. Pragmatic, deal-oriented sociability. Cuisine, Cantonese opera, and a dense civic associational life serve as social infrastructure for business. Less deference to formal credentials, more deference to demonstrated capability and relational reliability.</p>`,
      bodyZh: `粤语为本生态系统内的高威望区域通语。务实、机会取向的社交模式。饮食、粤剧与密集的民间社团构成商业的社会基建。对正式学历的让步较少,对展示能力与关系可靠性的让步较多。`
    },
    {
      kicker: ["Hong Kong · 香港"],
      titleEn: "Hybrid cosmopolitan register",
      titleZh: "混合都市语调"
,
      bodyEn: `Cantonese with embedded English in working speech. Cinema, music, and design that exported a distinct aesthetic globally for forty years. Pragmatism cohabits with high-end luxury and a long literary-criticism tradition. The cultural register is unambiguously mainland-Chinese in some registers and unambiguously cosmopolitan in others, switching contextually.`,
      bodyZh: `粤语夹英语为工作口语。电影、音乐与设计在四十年间向全球输出鲜明美学。务实与高端奢侈、长期的文艺批评传统并存。文化语调在部分语境中明显为大陆中文,而在另一些语境中明显为国际都会语调,随情境切换。`
    }
  ];
  function renderCulture() {
    const host = document.getElementById("cultureCards");
    if (!host) return;
    host.innerHTML = cultureCards.map(c => `
      <div class="card">
        <div class="kicker">${c.kicker[0]}</div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderCulture();

  // ─── Module 09 · Infrastructure cards ────────────────────────────
  const infraCards = [
    {
      kicker: ["High-speed rail", "高铁"],
      titleEn: "Distance compressed by 80%",
      titleZh: "距离被压缩 80%"
,
      bodyEn: `Beijing to Shanghai: 4 hours 18 minutes by HSR. Beijing to Hong Kong: 9 hours direct. The HSR network functionally collapsed inter-city distance and let the four megaregions act as labor and capital pools for each other. The losers in the network are mid-tier inland cities that the HSR routes <em>around</em>, not through.</p>`,
      bodyZh: `京沪高铁仅 4 小时 18 分。京港直达 9 小时。高铁网络实质上压缩了城际距离,让四大都市区可作为彼此的劳动与资本池。其失败者是高铁<em>绕过</em>而非穿越的中等内陆城市。`
    },
    {
      kicker: ["Deep-water ports", "深水港"],
      titleEn: "Channel depth determines container size",
      titleZh: "航道水深决定箱级"
,
      bodyEn: `A 16-meter channel handles today&apos;s 24,000-TEU vessels; a 12-meter channel does not. Shanghai (Yangshan), Ningbo-Zhoushan, Shenzhen-Yantian, Hong Kong, Tianjin: all dredged and re-dredged at scale. The investment difference between dredging-capable and dredging-incapable port cities is one of the largest single drivers of regional differentiation.`,
      bodyZh: `16 米航道可应对当今 24,000 TEU 巨轮,12 米则不能。上海洋山、宁波—舟山、深圳盐田、香港、天津——皆经大规模疏浚与再疏浚。可疏浚与不可疏浚港口城市之间的投资差,是区域分化的最大单项驱动之一。`
    },
    {
      kicker: ["Fiber backbone", "光纤骨干"],
      titleEn: "Where the cables land matters",
      titleZh: "海缆登陆点的重要性"
,
      bodyEn: `International submarine cables land at a small number of coastal stations. In China these are concentrated near Shanghai, Hong Kong, and (increasingly) the Pearl Delta. Cable proximity does not just affect latency; it affects which city becomes the natural data-center hub, the natural cross-border financial settlement node, the natural location for cloud HQs.`,
      bodyZh: `国际海底光缆登陆于少数沿海站点。在中国,这些主要集中于上海、香港、及日益增加的珠三角。海缆邻近性影响的不仅是延迟,更决定哪座城市成为数据中心枢纽、跨境金融结算节点、云计算总部的自然所在。`
    },
    {
      kicker: ["Airports", "机场"],
      titleEn: "Hub status is path-dependent",
      titleZh: "枢纽地位的路径依赖"
,
      bodyEn: `Hong Kong, Pudong, Beijing Daxing, Guangzhou Baiyun: all hub airports, but with different international-route portfolios. Once an airline allocates its long-haul slots to a city, that allocation tends to persist for decades. Airport hub status is a slow variable that compounds.`,
      bodyZh: `香港、浦东、北京大兴、广州白云——皆为枢纽机场,但国际航线组合各异。航空公司一旦把长航班时刻配置给某城,该配置通常延续数十年。机场枢纽地位是缓慢累积的变量。`
    }
  ];
  function renderInfra() {
    const host = document.getElementById("infraCards");
    if (!host) return;
    host.innerHTML = infraCards.map(c => `
      <div class="card">
        <div class="kicker"><span lang="en">${c.kicker[0]}</span><span lang="zh">${c.kicker[1]}</span></div>
        <h3><span lang="en">${c.titleEn}</span><span lang="zh">${c.titleZh}</span></h3>
        <p><span lang="en">${c.bodyEn}</span><span lang="zh">${c.bodyZh}</span></p>
      </div>
    `).join("");
  }
  renderInfra();

  // ─── Module 10 · Simulator ───────────────────────────────────────
  const simRegions = {
    beijing:   { en: "Beijing-Tianjin-Hebei", zh: "京津冀",     base: { gdp: 60, talent: 75, finance: 55, openness: 45, equity: 55, resilience: 60 } },
    yangtze:   { en: "Yangtze River Delta",    zh: "长三角",     base: { gdp: 85, talent: 85, finance: 85, openness: 75, equity: 60, resilience: 75 } },
    pearl:     { en: "Pearl River Delta",      zh: "珠三角",     base: { gdp: 80, talent: 70, finance: 70, openness: 90, equity: 50, resilience: 70 } },
    hk:        { en: "Hong Kong",              zh: "香港",       base: { gdp: 70, talent: 75, finance: 95, openness: 95, equity: 45, resilience: 65 } },
    shanghai:  { en: "Shanghai (city)",        zh: "上海(单市)", base: { gdp: 90, talent: 90, finance: 95, openness: 85, equity: 55, resilience: 75 } }
  };
  const simScenarios = {
    baseline:    { en: "2050 baseline", zh: "2050 基准",        mod: { gdp: 0,  finance: 0,  openness: 0  } },
    demoDecline: { en: "Demographic decline", zh: "人口下行",     mod: { gdp: -10, talent: -10, equity: -5 } },
    aiBoom:      { en: "AI / automation boom", zh: "AI 自动化繁荣", mod: { gdp: 10, talent: 5, equity: -10, resilience: 5 } },
    fragmented:  { en: "Trade fragmentation", zh: "贸易碎片化",    mod: { gdp: -10, openness: -20, finance: -10 } },
    pacificEra:  { en: "Pacific-centered globalization", zh: "以太平洋为中心的全球化", mod: { gdp: 8, finance: 8, openness: 8 } }
  };
  const simDims = [
    ["gdp",        "GDP/cap (rel.)",   "人均 GDP(相对)"],
    ["talent",     "Talent retention", "人才留存"],
    ["finance",    "Financial depth",  "金融深度"],
    ["openness",   "External openness", "对外开放"],
    ["equity",     "Distributional equity", "分配公平"],
    ["resilience", "Resilience",       "抗风险"]
  ];
  function fillSimSelects() {
    const r = document.getElementById("simRegion");
    const s = document.getElementById("simScenario");
    r.innerHTML = Object.keys(simRegions).map(k =>
      `<option value="${k}">${simRegions[k].en} · ${simRegions[k].zh}</option>`
    ).join("");
    s.innerHTML = Object.keys(simScenarios).map(k =>
      `<option value="${k}">${simScenarios[k].en} · ${simScenarios[k].zh}</option>`
    ).join("");
  }
  fillSimSelects();
  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }
  function runSim() {
    const reg = simRegions[document.getElementById("simRegion").value];
    const sc  = simScenarios[document.getElementById("simScenario").value];
    const stateLvl = +document.getElementById("simState").value;
    const open     = +document.getElementById("simOpen").value;
    const migrate  = +document.getElementById("simMigrate").value;

    const scores = {};
    simDims.forEach(d => {
      let v = reg.base[d[0]];
      if (sc.mod[d[0]] !== undefined) v += sc.mod[d[0]];
      if (d[0] === "gdp")        v += (stateLvl - 50) * 0.15 + (open - 50) * 0.1;
      if (d[0] === "finance")    v += (open - 50) * 0.3 - (stateLvl - 50) * 0.05;
      if (d[0] === "openness")   v += (open - 50) * 0.5 + (migrate - 50) * 0.15;
      if (d[0] === "equity")     v += (migrate - 50) * 0.2 + (stateLvl - 50) * 0.1;
      if (d[0] === "resilience") v += (stateLvl - 50) * 0.15 + (open - 50) * 0.05;
      if (d[0] === "talent")     v += (migrate - 50) * 0.25 + (open - 50) * 0.1;
      scores[d[0]] = clamp(v);
    });

    document.getElementById("simBars").innerHTML = simDims.map(d => `
      <div class="sbar">
        <span><span lang="en">${d[1]}</span><span lang="zh">${d[2]}</span></span>
        <span class="meter"><i style="width:${scores[d[0]]}%"></i></span>
        <span class="v">${scores[d[0]]}</span>
      </div>
    `).join("");

    const en = `Region <strong>${reg.en}</strong> in scenario <strong>${sc.en}</strong>. State investment ${stateLvl}, openness ${open}, migration ${migrate}. GDP ${scores.gdp}, talent ${scores.talent}, finance ${scores.finance}, openness ${scores.openness}, equity ${scores.equity}, resilience ${scores.resilience}. Notice: high state investment lifts resilience but compresses finance; high openness lifts finance but rises with vulnerability to fragmentation. There is no universal optimum — the right setting depends on what you are optimizing for.`;
    const zh = `区域 <strong>${reg.zh}</strong> 在 <strong>${sc.zh}</strong> 情景下。国家投资 ${stateLvl},开放度 ${open},移民接纳 ${migrate}。GDP ${scores.gdp},人才 ${scores.talent},金融 ${scores.finance},开放 ${scores.openness},公平 ${scores.equity},抗风险 ${scores.resilience}。注意:高国家投资抬升抗风险,但压制金融;高开放抬升金融,同时升高碎片化暴露。无通用最优解——具体最佳取决于优化目标。`;
    document.getElementById("simReadout").innerHTML = `<span lang="en">${en}</span><span lang="zh">${zh}</span>`;
  }
  ["simRegion", "simScenario", "simState", "simOpen", "simMigrate"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", runSim);
    el.addEventListener("change", runSim);
  });
  runSim();

  // ─── AI ──────────────────────────────────────────────────────────
  const aiCanned = [
    {
      qEn: "Why is Beijing not also the financial center?",
      qZh: "为何北京不是金融中心?",
      aEn: `<p><em>Geographer · structural answer</em></p>
        <p>Three reasons that compound.</p>
        <p><strong>1. Path dependence.</strong> The treaty-port era built the country&apos;s first stock exchange, modern banks, and contract-law infrastructure in Shanghai. After 1990, the state reactivated rather than relocated this stack.</p>
        <p><strong>2. Conflict of interest.</strong> A state that simultaneously runs the political center and the financial center faces tighter trade-offs between regulatory prerogative and market predictability. Separation reduces that friction.</p>
        <p><strong>3. International integration.</strong> Global capital prefers cities with deep institutional infrastructure for cross-border flow — concessions history, cosmopolitan labor markets, currency conventions. Shanghai and HK have it; Beijing structurally does not.</p>`,
      aZh: `<p><em>地理学家 · 结构性答复</em></p>
        <p>三个相互复合的原因。</p>
        <p><strong>1. 路径依赖。</strong>通商口岸时代将中国首座证券交易所、现代银行与合同法基建建于上海。1990 年后,国家是重新激活而非迁移此一堆栈。</p>
        <p><strong>2. 利益冲突。</strong>同时承担政治中心与金融中心的国家,在监管特权与市场可预测性之间面临更紧张的权衡。分置减少了此种摩擦。</p>
        <p><strong>3. 国际化整合。</strong>全球资本偏好对跨境流动具备深度制度基建的城市——租界史、国际化劳动力市场、货币惯例。上海与香港具备之,北京在结构上不具备。</p>`
    },
    {
      qEn: "Will Shenzhen overtake Hong Kong?",
      qZh: "深圳会超过香港吗?",
      aEn: `<p><em>Geographer · already partial answer</em></p>
        <p>By GDP, manufacturing output, container traffic, and population — Shenzhen has overtaken Hong Kong. By financial depth, common-law contract enforcement, free convertibility, and global headquarter density — Hong Kong remains ahead.</p>
        <p>The question is whether those second-category attributes can be replicated in Shenzhen. Some can: deep equity markets, talent density. Some cannot easily: a separate currency, a separate legal system, free movement of capital. As long as &quot;one country, two systems&quot; persists in some form, the two cities are likely to specialize complementarily rather than substitute for each other.</p>
        <p>The right framing: Shenzhen and Hong Kong are <em>parts of one regional civilization</em>, not rivals. The Pearl Delta benefits from having both.</p>`,
      aZh: `<p><em>地理学家 · 已部分发生的答复</em></p>
        <p>从 GDP、制造业产出、集装箱吞吐与人口看——深圳已超过香港。从金融深度、普通法契约执行、自由可兑换以及全球总部密度看——香港仍领先。</p>
        <p>问题在于第二类属性能否在深圳复制。部分可以:深度股票市场、人才密度。部分不易:独立货币、独立法律体系、资本自由流动。只要"一国两制"以某种形式延续,两座城市更可能形成互补专业化,而非彼此替代。</p>
        <p>正确的框架:深圳与香港是<em>同一区域文明的组成部分</em>,而非对手。珠三角受益于两者并存。</p>`
    },
    {
      qEn: "Why does the Yangtze Delta self-coordinate?",
      qZh: "长三角为何能自我协调?",
      aEn: `<p><em>Geographer · structural answer</em></p>
        <p>Look at the city list: Shanghai, Suzhou, Hangzhou, Nanjing, Hefei, Ningbo. None of them dominates the others by more than 2x in GDP. None is the others&apos; provincial capital. None has unilateral political authority over the others.</p>
        <p>This forces coordination by negotiation rather than command. High-speed rail planning, port-load balancing between Shanghai and Ningbo, university joint programs — all are negotiated agreements among peers, not directives. The result is messy but unusually flexible.</p>
        <p>Compare Beijing-Tianjin-Hebei, where Beijing is overwhelmingly the senior partner. Coordination there happens, but more by directive — and consequently absorbs less of the local information that delta cities trade with each other constantly.</p>`,
      aZh: `<p><em>地理学家 · 结构性答复</em></p>
        <p>看看城市名单:上海、苏州、杭州、南京、合肥、宁波。没有一座在 GDP 上比其余高出两倍以上。没有一座是其他城市的省会。没有一座对其他享有单方面政治权威。</p>
        <p>这迫使协调通过协商而非指令进行。高铁规划、上海与宁波港务负载平衡、大学联合项目——皆为同辈之间的协商协议,而非命令。结果较为零散,却异常灵活。</p>
        <p>对照京津冀,北京压倒性资深。协调发生,但更多通过指令——因而较少吸纳长三角城市彼此持续交换的本地信息。</p>`
    },
    {
      qEn: "Why is the Pearl Delta so private-sector heavy?",
      qZh: "珠三角民营经济为何如此活跃?",
      aEn: `<p><em>Geographer · institutional history</em></p>
        <p>Several stacked reasons.</p>
        <p><strong>Diaspora capital.</strong> Cantonese emigration to Southeast Asia and beyond created a return-investment channel that was active by the 1980s. State capital had no comparable foreign reserve.</p>
        <p><strong>SEZ origins.</strong> Shenzhen, Zhuhai, Shantou, Xiamen were designated specifically to experiment with non-state economic forms. State-led investment dominated other regions during the same period.</p>
        <p><strong>Distance from Beijing.</strong> Lingnan has historically been administered loosely from the capital. Innovation in commercial form has had more room to develop, and new private firms have had less need to first satisfy the political center.</p>
        <p><strong>Cantonese commercial culture.</strong> A pre-existing register of mercantile practice — measured by guild density, customary trade law, business-family continuity — gave the SEZ era a running start that other regions lacked.</p>`,
      aZh: `<p><em>地理学家 · 制度史答复</em></p>
        <p>多重原因叠加。</p>
        <p><strong>侨资。</strong>粤民远赴东南亚及更远,形成 1980 年代已活跃的回乡投资渠道。国家资本无类似外汇储备。</p>
        <p><strong>特区起源。</strong>深圳、珠海、汕头、厦门特设以试验非国营经济形式。同期其他区域以国家主导投资为主。</p>
        <p><strong>远离北京。</strong>岭南历来从京师方向管理较松。商业形式创新有更多空间,新民营企业先须满足政治中心的必要性较低。</p>
        <p><strong>粤商文化。</strong>事先存在的商业实践语调——表现为行会密度、习惯商律、商家世代延续——为特区时代提供了其他区域所缺的起跑速度。</p>`
    },
    {
      qEn: "Will China's economic center keep shifting south?",
      qZh: "中国经济重心会持续南移吗?",
      aEn: `<p><em>Geographer · qualified yes, with caveats</em></p>
        <p>The post-1978 trend has been clear: south and coastward. Container ports, manufacturing share, financial activity, university research, population — all migrating in roughly the same direction.</p>
        <p>What could halt or reverse this?</p>
        <p><strong>Demographic decline.</strong> If working-age population contracts faster on the coast than inland (already happening in some provinces), the coast loses some of its labor advantage.</p>
        <p><strong>Climate exposure.</strong> Coastal megacities are also delta cities. A century of significant sea-level rise hits them harder than inland Beijing.</p>
        <p><strong>Trade fragmentation.</strong> If global trade volumes flatten, the coastal advantage is reduced. Inland industry would compete on different terms.</p>
        <p><strong>State direction.</strong> Major projects like Xiong&apos;an, Western Development, and inland HSR can re-route some growth deliberately.</p>
        <p>Best estimate: continued southward drift, but slower than 1990–2020, with significant inland resilience driven by policy.</p>`,
      aZh: `<p><em>地理学家 · 有条件的是,附说明</em></p>
        <p>1978 年后趋势明确:南向、沿海。集装箱港、制造业份额、金融活跃度、高校研究、人口——大致同一方向迁移。</p>
        <p>可能减缓或逆转的因素?</p>
        <p><strong>人口下行。</strong>若沿海劳动人口收缩快于内陆(部分省份已发生),沿海的劳动优势削减。</p>
        <p><strong>气候暴露。</strong>沿海超大城市同时为三角洲城市。海平面在百年尺度上的显著上升,对其冲击大于内陆北京。</p>
        <p><strong>贸易碎片化。</strong>若全球贸易量趋平,沿海优势收窄。内陆产业将以不同条件竞争。</p>
        <p><strong>国家方向。</strong>雄安、西部开发、内陆高铁等重大工程可有意改道部分增长。</p>
        <p>最佳估计:持续南向漂移,但速度低于 1990–2020 年,内陆在政策驱动下保有显著韧性。</p>`
    }
  ];

  function renderPrompts() {
    const host = document.getElementById("aiPrompts");
    if (!host) return;
    host.innerHTML = aiCanned.map((c, i) => `
      <button class="ai-prompt" data-idx="${i}">
        <span lang="en">${c.qEn}</span><span lang="zh">${c.qZh}</span>
      </button>
    `).join("");
    host.querySelectorAll(".ai-prompt").forEach(b => {
      b.addEventListener("click", () => {
        const idx = +b.dataset.idx;
        const c = aiCanned[idx];
        document.getElementById("aiOutput").innerHTML =
          `<span lang="en">${c.aEn}</span><span lang="zh">${c.aZh}</span>`;
      });
    });
  }
  renderPrompts();

  function freeTextAnswer(qRaw) {
    const q = qRaw.toLowerCase();
    const lang = root.getAttribute("data-lang") || "en";

    const matches = [];
    aiCanned.forEach(c => {
      const en = c.qEn.toLowerCase();
      const zh = c.qZh;
      let score = 0;
      en.split(/\s+/).forEach(w => { if (w.length > 3 && q.includes(w)) score++; });
      [...zh].forEach(ch => { if (q.includes(ch)) score++; });
      if (score) matches.push({ c, score });
    });
    matches.sort((a, b) => b.score - a.score);
    if (matches.length && matches[0].score >= 2) {
      return lang === "zh" ? matches[0].c.aZh : matches[0].c.aEn;
    }

    const topics = [
      { kw: ["beijing", "北京"], en: `Beijing is structurally an administrative city: government employment is the dominant prestige employer, university density is highest in the country, but international trade share is low and financial depth runs second to Shanghai. Its hinterland (Hebei) carries pollution and heavy-industry capacity that Beijing itself has progressively pushed out.`, zh: `北京在结构上是行政性城市:政府类就业为最具威望的雇主,高校密度全国最高,但国际贸易占比低,金融深度居上海之后。其腹地河北承担北京自身逐步外推的污染与重工业产能。` },
      { kw: ["shenzhen", "深圳"], en: `Shenzhen is structurally a 1980 SEZ that became a manufacturing-and-electronics megacity. Its key feature is talent import without proportional talent training — it pulls graduates from Beijing, Wuhan, Wuhan, Xi&apos;an universities and pays them with private-sector compensation Beijing institutions cannot match.`, zh: `深圳在结构上是 1980 年特区演化而成的制造-电子超大城市。其关键特征是"引入人才远超培养"——以北京、武汉、西安等高校的毕业生为来源,以北京制度无法匹敌的民营薪资吸纳之。` },
      { kw: ["hukou", "户籍"], en: `The household-registration system attaches social benefits — schools, healthcare, housing eligibility — to where you are registered, not where you live. It compresses migration costs for the receiving cities and externalizes them onto migrants. Reform has been partial: Tier-2 cities have liberalized; tier-1 cities still ration aggressively.`, zh: `户籍制度将社会福利——学校、医疗、住房资格——挂靠于登记地,而非实际居住地。这压低了流入城市的迁移成本,把代价外化给流动人口本身。改革推进有限:二线城市已宽松,一线仍严格配给。` },
      { kw: ["hong kong", "香港"], en: `Hong Kong holds the densest stack of common-law commercial institutions in greater China. Its currency peg, free port, separate exchange, and English-language contract law give it a structurally different role from Shanghai even when financial volumes overlap.`, zh: `香港拥有大中华区最密集的普通法商业制度堆栈。其货币挂钩、自由港、独立证券交易所、英文合同法,使其角色在结构上不同于上海,即便金融体量有所重叠。` }
    ];
    for (const t of topics) {
      if (t.kw.some(k => q.includes(k.toLowerCase()))) {
        return lang === "zh" ? `<p><em>地理学家 · 主题答复</em></p><p>${t.zh}</p>` : `<p><em>Geographer · topic answer</em></p><p>${t.en}</p>`;
      }
    }

    return lang === "zh"
      ? `<p><em>地理学家 · 一般答复</em></p>
         <p>这一问题没有直接对应的预设回答。我会从地理、制度与激励三方向重新组合,但不会越过证据虚构断言,也不会作地域贬抑。</p>
         <p>把问题落实到具体区域、具体行业或具体时段,我能给出更结构化的回答。</p>`
      : `<p><em>Geographer · general answer</em></p>
         <p>I do not have a directly matching canned answer. I will reason from geography, institutions, and incentives — but I will not invent claims past the evidence, and I will not produce regional disparagement.</p>
         <p>Ground the question in a specific region, sector, or period and I can give a more structured answer.</p>`;
  }

  document.getElementById("aiSend").addEventListener("click", () => {
    const v = document.getElementById("aiInput").value.trim();
    if (!v) return;
    document.getElementById("aiOutput").innerHTML = freeTextAnswer(v);
  });
  document.getElementById("aiInput").addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("aiSend").click();
  });

})();
