const stocks = [
  {
    ticker: "NVDA",
    company: "Nvidia",
    group: "热门科技",
    filters: ["tech", "global500", "highImpact"],
    score: 88,
    impact: "高冲击",
    summary: "AI资本开支、GPU供应链、出口限制同时处在可产生新闻的窗口。",
    thesis:
      "未来10个交易日最值得预判的不是单条利好，而是AI基础设施需求是否继续被媒体、供应链和云厂商预算共同确认。若出现订单扩张或产能追加新闻，市场容易沿半导体链条扩散；若监管或出口限制升温，短线波动会放大。",
    timeline: [42, 48, 53, 66, 72, 68, 61, 58, 64, 70],
    scenarios: [
      {
        label: "云厂商AI订单继续升温",
        prob: 68,
        tone: "good",
        copy: "可能出现云资本开支上修、GPU采购追加、供应链产能扩张等新闻。"
      },
      {
        label: "出口管制或政策限制",
        prob: 39,
        tone: "risk",
        copy: "政策表述、芯片出口规则或区域销售限制会带来高波动。"
      },
      {
        label: "分析师调高目标价",
        prob: 44,
        tone: "neutral",
        copy: "若新闻热度与股价强势共振，卖方观点可能形成二次传播。"
      }
    ],
    evidence: [
      "过去90日同类新闻中，AI订单、云资本开支和供应链产能是最高频主题。",
      "半导体链条公司常在财报前后释放需求、产能、毛利率相关线索。",
      "监管新闻对NVDA属于低频高冲击，必须单独建风险情景。"
    ],
    validation: [
      "同步观察MSFT、AMZN、GOOGL资本开支表述。",
      "观察TSM、ASML、AVGO、AMD是否同步出现订单或产能新闻。",
      "若SMH强于QQQ且成交额放大，新闻兑现概率权重上调。"
    ],
    headlines: [
      "大型云厂商计划扩大AI芯片采购规模",
      "供应链称下一代GPU需求仍高于产能",
      "美国考虑调整先进芯片出口规则"
    ]
  },
  {
    ticker: "FCX",
    company: "Freeport-McMoRan",
    group: "资源股",
    filters: ["resource", "highImpact"],
    score: 81,
    impact: "中高冲击",
    summary: "铜价、矿山供给、电网投资和美元走势构成10日新闻主线。",
    thesis:
      "FCX未来新闻更可能来自商品端而不是公司本身。若铜价继续走强，新闻会围绕供给扰动、电力投资、AI数据中心用电和新能源需求展开；若美元走强或中国需求走弱，新闻方向会迅速转为估值压力。",
    timeline: [35, 43, 50, 57, 63, 60, 54, 58, 62, 66],
    scenarios: [
      {
        label: "铜价突破带动矿业新闻",
        prob: 57,
        tone: "good",
        copy: "可能出现铜供给紧张、库存下降、矿山扰动或电网需求相关新闻。"
      },
      {
        label: "美元反弹压制资源股",
        prob: 34,
        tone: "risk",
        copy: "若美元和实际利率上行，资源股新闻可能从需求转向压力。"
      },
      {
        label: "行业并购或矿山审批",
        prob: 22,
        tone: "macro",
        copy: "低概率但容易触发资源板块重估，需监控监管与资产交易线索。"
      }
    ],
    evidence: [
      "资源股新闻通常由商品价格先行，随后媒体补充供需解释。",
      "铜与AI电力、电网升级、新能源主题存在跨行业叙事连接。",
      "FCX对美元和全球制造业预期敏感，宏观数据会影响新闻语气。"
    ],
    validation: [
      "观察COMEX铜价、美元指数、10年期实际利率。",
      "观察SCCO、BHP、RIO、VALE是否同向异动。",
      "若铜价上涨但FCX不跟，降低新闻利好可信度。"
    ],
    headlines: [
      "铜价因库存下降和电力需求预期继续走高",
      "矿山供应扰动推升金属价格",
      "美元走强压制大宗商品相关股票"
    ]
  },
  {
    ticker: "XOM",
    company: "Exxon Mobil",
    group: "资源股 / 全球500强",
    filters: ["resource", "global500"],
    score: 77,
    impact: "中高冲击",
    summary: "油价、库存、地缘供应扰动和资本回报是主要新闻来源。",
    thesis:
      "XOM未来10日的新闻预测重点是油价路径和能源供应。它不像成长股依赖公司叙事，更多取决于EIA库存、OPEC表态、地缘政治和原油价格是否把新闻议程推向供给紧张或需求疲软。",
    timeline: [44, 49, 55, 53, 59, 62, 58, 55, 61, 63],
    scenarios: [
      {
        label: "库存下降或供应扰动",
        prob: 61,
        tone: "good",
        copy: "可能出现油价上涨、库存下降、供应中断相关新闻。"
      },
      {
        label: "需求疲软叙事回归",
        prob: 37,
        tone: "risk",
        copy: "若宏观数据走弱，能源新闻会转向需求担忧。"
      },
      {
        label: "股东回报与资本纪律",
        prob: 29,
        tone: "neutral",
        copy: "回购、股息、资本开支纪律可能成为防御型资金关注点。"
      }
    ],
    evidence: [
      "能源巨头短线新闻常由油价和库存数据驱动。",
      "全球500强属性让XOM更容易被宏观资金作为能源代表交易。",
      "地缘风险虽然不可精确预测，但对油价新闻具有高冲击。"
    ],
    validation: [
      "观察WTI、Brent、EIA库存数据和能源ETF XLE。",
      "观察CVX、COP、SLB是否形成板块共振。",
      "若油价上涨但XLE走弱，说明市场更关注需求风险。"
    ],
    headlines: [
      "美国原油库存下降推动油价走高",
      "能源股受供应扰动担忧提振",
      "经济放缓担忧拖累原油需求预期"
    ]
  },
  {
    ticker: "TSM",
    company: "Taiwan Semiconductor",
    group: "热门科技 / 全球500强",
    filters: ["tech", "global500", "highImpact"],
    score: 84,
    impact: "高冲击",
    summary: "先进制程、AI封装产能和地缘风险是最重要新闻变量。",
    thesis:
      "TSM的未来新闻大概率在AI供应链和地缘风险之间摆动。若先进制程或CoWoS产能继续被报道，ADR会受益于AI链条；若出口限制或区域政治新闻升温，估值会先反映风险。",
    timeline: [39, 46, 52, 60, 67, 64, 59, 61, 65, 69],
    scenarios: [
      {
        label: "CoWoS与先进制程扩产",
        prob: 62,
        tone: "good",
        copy: "可能出现AI封装产能、客户追加订单、先进节点需求强劲新闻。"
      },
      {
        label: "地缘或出口限制升温",
        prob: 33,
        tone: "risk",
        copy: "低频但会直接影响ADR估值和半导体风险偏好。"
      },
      {
        label: "客户链条联动",
        prob: 48,
        tone: "neutral",
        copy: "NVDA、AMD、AVGO新闻可能反向提高TSM新闻生成概率。"
      }
    ],
    evidence: [
      "TSM新闻经常由客户需求、先进制程、封装产能三条线交叉触发。",
      "ADR短线对半导体ETF和地缘政治标题敏感。",
      "全球500强和AI供应链双重身份提升媒体覆盖密度。"
    ],
    validation: [
      "观察NVDA、AMD、AVGO、ASML新闻是否同步。",
      "观察SMH、SOXX、台湾相关ETF的相对强弱。",
      "监控export control、Taiwan、CoWoS、capacity等关键词。"
    ],
    headlines: [
      "台积电先进封装产能扩张以满足AI需求",
      "主要AI芯片客户追加先进制程订单",
      "半导体出口限制担忧重新升温"
    ]
  },
  {
    ticker: "WMT",
    company: "Walmart",
    group: "全球500强",
    filters: ["global500"],
    score: 71,
    impact: "中冲击",
    summary: "消费数据、财报预期、价格策略和防御资金流入是新闻来源。",
    thesis:
      "WMT的10日新闻预判更偏防御和消费。若宏观数据偏弱，市场可能围绕低价零售、会员增长和食品通胀形成新闻；若消费者支出强劲，WMT会成为消费韧性的代表。",
    timeline: [30, 34, 38, 42, 48, 51, 47, 50, 54, 56],
    scenarios: [
      {
        label: "消费者转向低价渠道",
        prob: 52,
        tone: "good",
        copy: "可能出现防御消费、客流、食品杂货份额提升相关新闻。"
      },
      {
        label: "消费数据走弱",
        prob: 41,
        tone: "risk",
        copy: "如果宏观数据疲软，新闻可能强调可选消费压力。"
      },
      {
        label: "财报预期或评级变化",
        prob: 36,
        tone: "neutral",
        copy: "卖方可能围绕毛利率、库存和电商增长调整观点。"
      }
    ],
    evidence: [
      "大型零售商新闻常由CPI、消费者信心、零售销售数据驱动。",
      "WMT全球500强属性使其容易成为消费健康度代理。",
      "防御资金流入时，相关新闻往往从估值转向稳定性。"
    ],
    validation: [
      "观察零售销售、CPI食品分项、消费者信心数据。",
      "观察COST、TGT、DG和XLP相对表现。",
      "若WMT强于XLY，说明市场偏向防御消费叙事。"
    ],
    headlines: [
      "消费者继续转向低价零售商",
      "食品价格变化影响大型零售商利润率预期",
      "分析师上调防御型零售股观点"
    ]
  }
];

stocks.push(
  {
    ticker: "IONQ",
    company: "IonQ",
    group: "热门科技 / 量子计算",
    filters: ["tech", "highImpact"],
    score: 91,
    impact: "极高冲击",
    summary: "量子计算主题弹性高，合同、技术路线或政府项目新闻都可能触发10日级别大波动。",
    thesis:
      "IONQ属于典型高弹性短线标的。未来10个交易日若出现量子计算订单、政府项目、云平台合作或同行共振新闻，涨幅可能明显超过大盘；但如果主题热度退潮，回撤也会很快。",
    timeline: [58, 64, 71, 77, 83, 79, 74, 81, 86, 88],
    scenarios: [
      { label: "量子商业订单或合作", prob: 52, tone: "good", copy: "合同、云平台接入、政府项目容易引发主题扩散。" },
      { label: "主题交易降温", prob: 36, tone: "risk", copy: "高估值和高波动会放大资金撤退。" },
      { label: "同行带动板块共振", prob: 47, tone: "neutral", copy: "RGTI、QBTS同步走强会提高新闻兑现概率。" }
    ],
    evidence: ["量子股对单条新闻和成交量异常高度敏感。", "短线涨幅主要由主题扩散和资金流驱动。", "同板块共振比单公司新闻更重要。"],
    validation: ["观察RGTI、QBTS、QTUM是否同步放量。", "监控contract、government、cloud、quantum advantage关键词。", "若涨幅脱离成交量，降低持续性判断。"],
    headlines: ["量子计算公司获得新的商业合作", "政府项目提升量子计算板块关注度", "量子主题股在高成交量中继续走强"]
  },
  {
    ticker: "RGTI",
    company: "Rigetti Computing",
    group: "热门科技 / 量子计算",
    filters: ["tech", "highImpact"],
    score: 89,
    impact: "极高冲击",
    summary: "小市值量子股，新闻和资金流对价格影响更陡峭。",
    thesis:
      "RGTI更像高波动放大器。它的10日预测重点不是基本面稳定性，而是量子主题是否继续被市场交易。若板块热度延续，单日跳涨可能直接改变10日收益。",
    timeline: [61, 69, 76, 82, 86, 80, 78, 84, 88, 90],
    scenarios: [
      { label: "量子板块资金继续流入", prob: 55, tone: "good", copy: "高波动资金偏好会推高小市值量子股弹性。" },
      { label: "融资或稀释担忧", prob: 31, tone: "risk", copy: "小公司若出现融资预期，短线估值会承压。" },
      { label: "技术进展新闻", prob: 38, tone: "neutral", copy: "硬件路线或系统性能新闻会提高关注度。" }
    ],
    evidence: ["小市值量子股历史波动显著高于大型科技股。", "板块行情中RGTI常受主题资金驱动。", "新闻兑现窗口短，需要10日内验证。"],
    validation: ["观察IONQ、QBTS是否同向。", "观察成交量是否超过20日均量两倍。", "监控融资、contract、partnership关键词。"],
    headlines: ["量子计算小盘股在主题交易中大幅走高", "Rigetti相关技术路线获得市场关注", "量子板块成交量继续放大"]
  },
  {
    ticker: "QBTS",
    company: "D-Wave Quantum",
    group: "热门科技 / 量子计算",
    filters: ["tech", "highImpact"],
    score: 87,
    impact: "极高冲击",
    summary: "量子退火路线有差异化叙事，适合新闻驱动型10日观察。",
    thesis:
      "QBTS的机会来自量子应用落地和板块共振。若新闻强调商业客户、优化应用或量子服务收入，市场可能给出高弹性反应；但没有后续新闻时，涨幅容易回吐。",
    timeline: [57, 63, 70, 78, 84, 81, 76, 82, 85, 87],
    scenarios: [
      { label: "商业应用新闻", prob: 49, tone: "good", copy: "客户案例、优化问题应用和云服务会增强叙事。" },
      { label: "主题热度回落", prob: 34, tone: "risk", copy: "无新增催化时，高波动股容易快速回撤。" },
      { label: "同行行情带动", prob: 51, tone: "neutral", copy: "IONQ/RGTI强势会提高QBTS短线赔率。" }
    ],
    evidence: ["QBTS对量子主题热度和成交量异常敏感。", "商业应用新闻比长期技术愿景更适合短线。", "板块共振能显著提高10日涨幅概率。"],
    validation: ["观察QTUM、IONQ、RGTI板块联动。", "监控customer、optimization、quantum cloud关键词。", "若涨幅伴随成交量萎缩，降低可信度。"],
    headlines: ["D-Wave量子应用案例获得市场关注", "量子计算板块继续吸引短线资金", "商业客户新闻推动量子服务公司走强"]
  },
  {
    ticker: "OKLO",
    company: "Oklo",
    group: "资源股 / 核电与AI电力",
    filters: ["resource", "highImpact"],
    score: 88,
    impact: "高冲击",
    summary: "AI数据中心电力需求与核能主题结合，容易形成10日级别催化。",
    thesis:
      "OKLO的短线弹性来自AI电力和先进核能两条叙事叠加。若出现数据中心供电、监管审批、合作协议或核能政策新闻，10日涨幅可能超过10%；但政策延迟会带来明显回撤。",
    timeline: [55, 62, 69, 75, 80, 77, 73, 79, 84, 86],
    scenarios: [
      { label: "AI电力合作新闻", prob: 48, tone: "good", copy: "数据中心供电叙事会放大核能主题交易。" },
      { label: "监管审批延后", prob: 29, tone: "risk", copy: "审批或商业化时间线不确定会压制估值。" },
      { label: "核能政策支持", prob: 42, tone: "macro", copy: "政策新闻可能带动SMR、CEG、UUUU同涨。" }
    ],
    evidence: ["核电主题与AI数据中心电力需求高度相关。", "OKLO对政策和合作新闻反应强烈。", "主题处在高关注阶段，适合10日事件窗口。"],
    validation: ["观察SMR、CEG、UUUU、VST是否联动。", "监控NRC、data center、power purchase关键词。", "若电力股强于大盘，主题可信度上调。"],
    headlines: ["先进核能公司受益于AI数据中心电力需求", "核能政策支持推动相关股票走强", "数据中心供电合作引发市场关注"]
  },
  {
    ticker: "MSTR",
    company: "Strategy",
    group: "加密链 / 高波动科技",
    filters: ["tech", "highImpact"],
    score: 86,
    impact: "高冲击",
    summary: "比特币价格、融资结构和加密情绪会直接影响10日收益。",
    thesis:
      "MSTR是加密风险偏好的放大器。若比特币突破或ETF资金流强，MSTR可能在10个交易日内给出超过10%的弹性；反过来，币价回落会迅速放大下跌。",
    timeline: [52, 60, 67, 73, 79, 76, 72, 78, 83, 85],
    scenarios: [
      { label: "比特币突破", prob: 46, tone: "good", copy: "币价上行会直接提高MSTR短线弹性。" },
      { label: "加密风险偏好回落", prob: 38, tone: "risk", copy: "若BTC转弱，MSTR通常更大幅波动。" },
      { label: "融资或持币新闻", prob: 35, tone: "neutral", copy: "增持、融资结构和溢价讨论会形成二次传播。" }
    ],
    evidence: ["MSTR对BTC价格变化具有高贝塔。", "加密主题常在10日内快速兑现。", "新闻与价格互相强化，需跟踪链上和ETF资金流。"],
    validation: ["观察BTC、COIN、HOOD和IBIT资金流。", "监控bitcoin treasury、convertible、ETF inflow关键词。", "若BTC未突破，降低MSTR目标涨幅。"],
    headlines: ["比特币突破带动相关股票走强", "加密资产资金流入推升高贝塔股票", "公司比特币持仓策略再度引发关注"]
  }
);

stocks.push(
  {
    ticker: "TSLA",
    company: "Tesla",
    group: "热门科技 / 高波动大盘",
    filters: ["tech", "global500", "highImpact"],
    score: 84,
    impact: "高冲击",
    summary: "交付、毛利率、监管和自动驾驶叙事都会让TSLA出现10日级别双向波动。",
    thesis:
      "TSLA适合做双向预测。若交付或自动驾驶新闻低于预期，10个交易日内可能出现超过10%的下跌；若机器人出租车、储能或交付数据超预期，也可能快速转强。",
    timeline: [54, 58, 63, 69, 75, 72, 68, 73, 78, 80],
    scenarios: [
      { label: "交付或毛利率压力", prob: 46, tone: "risk", copy: "价格战、库存和交付低于预期会触发下行新闻。" },
      { label: "自动驾驶催化", prob: 38, tone: "good", copy: "产品节点或监管许可可能使空头回补。" },
      { label: "高波动横盘", prob: 32, tone: "neutral", copy: "无确定新闻时，容易被期权和情绪驱动。" }
    ],
    evidence: ["TSLA对交付、价格和监管新闻高度敏感。", "大盘股中少数能保持10日双向大波动。", "新闻和期权仓位容易互相放大。"],
    validation: ["观察交付预估、毛利率评论、FSD/robotaxi关键词。", "观察ARKK、RIVN、LCID和可选消费板块。", "若成交量放大但新闻偏负，优先看下跌情景。"],
    headlines: ["电动车交付预期再度承压", "自动驾驶监管进展推动市场重新定价", "价格竞争压缩电动车利润率"]
  },
  {
    ticker: "ENPH",
    company: "Enphase Energy",
    group: "资源股 / 清洁能源",
    filters: ["resource", "highImpact"],
    score: 82,
    impact: "高冲击",
    summary: "太阳能需求、利率和库存去化决定短线方向，适合预测下跌或反弹。",
    thesis:
      "ENPH的10日波动往往由需求预期和利率变化触发。若住宅太阳能需求继续疲弱，偏下跌；若利率预期转松或库存改善，容易反弹超过10%。",
    timeline: [50, 56, 62, 67, 71, 69, 64, 70, 74, 76],
    scenarios: [
      { label: "需求疲弱或库存压力", prob: 44, tone: "risk", copy: "渠道库存和安装需求新闻可能压低估值。" },
      { label: "利率转松带动反弹", prob: 37, tone: "good", copy: "降息预期会改善太阳能板块风险偏好。" },
      { label: "评级下调", prob: 29, tone: "neutral", copy: "卖方观点变化会放大趋势。" }
    ],
    evidence: ["清洁能源股对利率和需求数据敏感。", "ENPH历史上容易出现10日级别大幅反弹或回撤。", "库存去化新闻常影响短线估值。"],
    validation: ["观察TAN、SEDG、利率和住宅太阳能需求评论。", "监控inventory、installations、guidance关键词。", "若TAN弱于QQQ，优先看下跌情景。"],
    headlines: ["住宅太阳能需求继续面临压力", "利率预期改善带动太阳能股反弹", "分析师下调清洁能源公司展望"]
  },
  {
    ticker: "RIVN",
    company: "Rivian",
    group: "热门科技 / 电动车",
    filters: ["tech", "highImpact"],
    score: 80,
    impact: "高冲击",
    summary: "交付、现金消耗、融资预期和合作新闻都可能造成10日双向波动。",
    thesis:
      "RIVN是典型事件驱动电动车票。正向来自交付改善、成本下降或合作；负向来自现金消耗、融资担忧和需求疲软。对你来说，它适合作为有限风险的波动候选，而不是长期持仓判断。",
    timeline: [49, 55, 61, 66, 72, 70, 65, 71, 75, 77],
    scenarios: [
      { label: "融资或现金消耗担忧", prob: 43, tone: "risk", copy: "资金链和产能爬坡新闻会带来下行压力。" },
      { label: "交付改善或合作", prob: 36, tone: "good", copy: "交付节奏改善和战略合作可触发反弹。" },
      { label: "电动车板块共振", prob: 34, tone: "neutral", copy: "TSLA、LCID、汽车供应链会影响情绪。" }
    ],
    evidence: ["RIVN对融资和交付新闻高度敏感。", "小盘成长属性使10日波动显著。", "板块情绪和公司新闻同样重要。"],
    validation: ["观察TSLA、LCID、汽车板块和信用利差。", "监控cash burn、delivery、partnership关键词。", "若高开低走且成交量放大，优先看下跌情景。"],
    headlines: ["电动车公司现金消耗担忧升温", "Rivian交付改善推动股价反弹", "汽车板块风险偏好走弱"]
  }
);

stocks.push(
  {
    ticker: "HOOD",
    company: "Robinhood",
    group: "加密链 / 交易平台",
    filters: ["tech", "highImpact"],
    score: 83,
    impact: "高冲击",
    summary: "交易活跃度、加密行情和散户风险偏好会造成10日双向波动。",
    thesis: "HOOD适合用来捕捉风险偏好的变化。若加密交易量和散户交易活跃度提升，偏上涨；若市场风险偏好回落或监管新闻升温，偏下跌。",
    timeline: [51, 58, 64, 70, 74, 72, 69, 75, 78, 80],
    scenarios: [
      { label: "交易量提升", prob: 44, tone: "good", copy: "加密和股票交易活跃度提高会改善收入预期。" },
      { label: "监管或风险偏好回落", prob: 35, tone: "risk", copy: "监管标题和市场降温会压制高贝塔金融科技。" },
      { label: "加密链共振", prob: 41, tone: "neutral", copy: "COIN、MSTR、BTC表现会影响短线方向。" }
    ],
    evidence: ["HOOD对交易量和加密行情敏感。", "成交活跃时短线弹性高于传统券商。", "风险偏好变化会快速反映到股价。"],
    validation: ["观察COIN、MSTR、BTC、IBIT资金流。", "监控trading volume、crypto revenue、SEC关键词。", "若金融科技整体走弱，降低看涨情景。"],
    headlines: ["交易平台受益于市场交易活跃度提升", "加密交易收入预期推升金融科技股票", "监管担忧压制交易平台估值"]
  },
  {
    ticker: "COIN",
    company: "Coinbase",
    group: "加密链 / 交易平台",
    filters: ["tech", "highImpact"],
    score: 85,
    impact: "高冲击",
    summary: "比特币、交易量、监管和ETF资金流决定10日波动方向。",
    thesis: "COIN是加密周期和监管预期的直接交易标的。币价突破时可能快速上涨；监管或交易量下降时也可能出现超过10%的回撤。",
    timeline: [53, 60, 68, 73, 78, 76, 72, 77, 82, 84],
    scenarios: [
      { label: "BTC突破和交易量上升", prob: 46, tone: "good", copy: "现货和衍生品交易活跃会改善收入预期。" },
      { label: "监管压力", prob: 37, tone: "risk", copy: "监管新闻会直接压制估值倍数。" },
      { label: "ETF资金流变化", prob: 39, tone: "neutral", copy: "资金流方向会影响加密股票风险偏好。" }
    ],
    evidence: ["COIN对BTC和交易量变化反应快。", "监管标题是高冲击风险源。", "流动性较好，适合纳入风控后候选池。"],
    validation: ["观察BTC、ETH、MSTR、HOOD和IBIT流入。", "监控SEC、staking、trading volume关键词。", "若BTC横盘但COIN放量，需验证是否有公司级新闻。"],
    headlines: ["加密交易量回升带动交易平台走强", "监管新闻令加密相关股票承压", "比特币ETF资金流入改善市场情绪"]
  },
  {
    ticker: "SMR",
    company: "NuScale Power",
    group: "资源股 / 核电与AI电力",
    filters: ["resource", "highImpact"],
    score: 82,
    impact: "高冲击",
    summary: "小型模块化反应堆、数据中心电力和政策新闻会带来10日波动。",
    thesis: "SMR的短线逻辑和OKLO类似，但更受核电项目、政策支持和数据中心电力叙事影响。方向取决于政策和项目新闻是否强化。",
    timeline: [50, 57, 63, 70, 75, 73, 69, 74, 79, 81],
    scenarios: [
      { label: "核能政策支持", prob: 42, tone: "good", copy: "政策或项目新闻会带动核电主题扩散。" },
      { label: "项目延迟", prob: 31, tone: "risk", copy: "商业化进度不确定会压制高估值。" },
      { label: "AI电力需求共振", prob: 40, tone: "macro", copy: "数据中心电力叙事会影响核电小盘股。" }
    ],
    evidence: ["SMR对核电政策和项目新闻敏感。", "AI电力主题提升关注度。", "波动较高但流动性可用于候选池补充。"],
    validation: ["观察OKLO、CEG、VST和电力板块。", "监控NRC、SMR project、data center power关键词。", "若核电主题不联动，降低单票可信度。"],
    headlines: ["小型模块化核反应堆项目获得关注", "AI电力需求继续推升核能主题", "核电项目时间线不确定引发回撤"]
  }
);

let activeFilter = "all";
let activeTicker = "NVDA";

const calendarMonth = {
  year: 2026,
  monthIndex: 5,
  label: "2026年6月",
  today: "2026-06-03"
};

const basePredictions = {
  IONQ: 15.8,
  RGTI: 16.4,
  QBTS: 15.2,
  OKLO: 14.6,
  MSTR: 13.8,
  TSLA: -12.8,
  ENPH: -13.6,
  RIVN: -14.2,
  HOOD: 12.7,
  COIN: 13.2,
  SMR: 12.4,
  TSM: 6.2,
  NVDA: 5.8,
  FCX: 4.6,
  XOM: 3.4,
  WMT: 2.2
};

const riskProfiles = {
  IONQ: { volumeStability: 68, stopPct: 6.7, eventDates: ["2026-06-10"], liquidity: "high", group: "quantum", m5: 2.0, m10: 16.0, signalPrice: 42.8 },
  RGTI: { volumeStability: 66, stopPct: 8.1, eventDates: ["2026-06-06"], liquidity: "medium", group: "quantum", m5: 18.0, m10: 5.0, signalPrice: 13.4 },
  QBTS: { volumeStability: 67, stopPct: 7.6, eventDates: ["2026-06-12"], liquidity: "medium", group: "quantum", m5: 15.0, m10: 4.0, signalPrice: 15.2 },
  OKLO: { volumeStability: 70, stopPct: 7.2, eventDates: ["2026-06-18"], liquidity: "high", group: "power", m5: 2.0, m10: 18.0, signalPrice: 65.7 },
  MSTR: { volumeStability: 76, stopPct: 8.0, eventDates: ["2026-06-11"], liquidity: "high", group: "crypto", m5: 12.0, m10: 4.0, signalPrice: 395.4 },
  TSLA: { volumeStability: 82, stopPct: 6.2, eventDates: ["2026-06-20"], liquidity: "high", group: "auto", m5: -3.8, m10: -5.4, signalPrice: 184.2 },
  ENPH: { volumeStability: 66, stopPct: 6.8, eventDates: ["2026-06-09"], liquidity: "high", group: "power", m5: -6.3, m10: -8.2, signalPrice: 42.5 },
  RIVN: { volumeStability: 72, stopPct: 7.4, eventDates: ["2026-06-13"], liquidity: "high", group: "auto", m5: -1.0, m10: -12.0, signalPrice: 12.7 },
  HOOD: { volumeStability: 78, stopPct: 6.5, eventDates: ["2026-06-26"], liquidity: "high", group: "crypto", m5: 4.5, m10: 9.1, signalPrice: 72.4 },
  COIN: { volumeStability: 80, stopPct: 7.1, eventDates: ["2026-06-27"], liquidity: "high", group: "crypto", m5: 6.1, m10: 11.3, signalPrice: 248.3 },
  SMR: { volumeStability: 67, stopPct: 6.8, eventDates: ["2026-06-21"], liquidity: "medium", group: "power", m5: 1.5, m10: 15.0, signalPrice: 28.6 },
  TSM: { volumeStability: 83, stopPct: 4.6, eventDates: ["2026-06-17"], liquidity: "high", group: "ai", m5: 3.4, m10: 7.2, signalPrice: 221.4 },
  NVDA: { volumeStability: 88, stopPct: 4.5, eventDates: ["2026-06-25"], liquidity: "high", group: "ai", m5: 4.2, m10: 8.5, signalPrice: 142.2 },
  FCX: { volumeStability: 77, stopPct: 5.1, eventDates: ["2026-06-16"], liquidity: "high", group: "resource", m5: 2.1, m10: 5.4, signalPrice: 46.7 },
  XOM: { volumeStability: 86, stopPct: 3.8, eventDates: ["2026-06-24"], liquidity: "high", group: "resource", m5: 1.0, m10: 3.2, signalPrice: 113.8 },
  WMT: { volumeStability: 90, stopPct: 2.9, eventDates: ["2026-06-19"], liquidity: "high", group: "defensive", m5: 0.8, m10: 2.4, signalPrice: 98.6 }
};

const directionRule = {
  m5: -0.6,
  m10: 0.7,
  threshold: 1.5,
  bias: {
    quantum: -0.5,
    power: 0.8,
    crypto: -1.2,
    storage: 0.3,
    ai: 0.5,
    auto: -0.8,
    resource: 0.2,
    defensive: 0.1
  }
};

const riskFilterState = {
  avoidEarnings: true,
  requireVolume: true,
  minVolume: 70,
  requireReward: true,
  minReward: 1.6,
  eventWindow: 4,
  weights: {
    event: 0.15,
    volume: 0.45,
    reward: 0.35
  }
};

const highConfidenceGate = {
  enabled: true,
  minAbs: 6,
  minDirectionMargin: 8,
  minQuality: 0.68,
  maxPerDay: 3
};

let currentQuotes = {};
let quoteGeneratedAt = null;
let dailyBars = {};
let barsGeneratedAt = null;

const stockList = document.querySelector("#stockList");
const calendarGrid = document.querySelector("#calendarGrid");
const calendarTitle = document.querySelector("#calendarTitle");
const filterEarnings = document.querySelector("#filterEarnings");
const filterVolume = document.querySelector("#filterVolume");
const volumeThreshold = document.querySelector("#volumeThreshold");
const volumeValue = document.querySelector("#volumeValue");
const filterReward = document.querySelector("#filterReward");
const rewardThreshold = document.querySelector("#rewardThreshold");
const rewardValue = document.querySelector("#rewardValue");
const filterSummary = document.querySelector("#filterSummary");
const detailGroup = document.querySelector("#detailGroup");
const detailName = document.querySelector("#detailName");
const detailScore = document.querySelector("#detailScore");
const detailThesis = document.querySelector("#detailThesis");
const timelineTrack = document.querySelector("#timelineTrack");
const scenarioGrid = document.querySelector("#scenarioGrid");
const evidenceList = document.querySelector("#evidenceList");
const validationList = document.querySelector("#validationList");
const headlineList = document.querySelector("#headlineList");

function getFilteredStocks() {
  if (activeFilter === "all") return stocks;
  return stocks.filter((stock) => stock.filters.includes(activeFilter));
}

function renderCalendar() {
  calendarTitle.textContent = `${calendarMonth.label} 入场确认型高置信度日历`;
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const daysInMonth = new Date(calendarMonth.year, calendarMonth.monthIndex + 1, 0).getDate();
  const firstWeekday = new Date(calendarMonth.year, calendarMonth.monthIndex, 1).getDay();
  const today = parseDate(calendarMonth.today);
  const cells = weekdays.map((day) => `<div class="weekday">${day}</div>`);

  for (let index = 0; index < firstWeekday; index += 1) {
    cells.push('<div class="day-cell is-weekend"><span class="market-closed">上月</span></div>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(calendarMonth.year, calendarMonth.monthIndex, day);
    const dateKey = formatDate(date);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const isToday = sameDate(date, today);
    const isFuture = date > today;

    if (isWeekend) {
      cells.push(`
        <article class="day-cell is-weekend ${isToday ? "is-today" : ""}">
          <div class="day-head">
            <span class="day-number">${day}</span>
            <span class="target-date">美股休市</span>
          </div>
          <div class="market-closed">不生成新预测</div>
        </article>
      `);
      continue;
    }

    if (isFuture) {
      cells.push(`
        <article class="day-cell is-weekend" data-date="${dateKey}">
          <div class="day-head">
            <span class="day-number">${day}</span>
            <span class="target-date">未到日期</span>
          </div>
          <div class="market-closed">等待当日预测</div>
        </article>
      `);
      continue;
    }

    const targetDate = addTradingDays(date, 10);
    const picks = buildDailyPicks(day, targetDate, today);
    cells.push(`
      <article class="day-cell ${isToday ? "is-today" : ""}" data-date="${dateKey}">
        <div class="day-head">
          <span class="day-number">${day}</span>
          <span class="target-date">验 ${formatShortDate(targetDate)}</span>
        </div>
        <div class="calendar-picks">
          ${
            picks.length
              ? picks
                  .map(
                    (pick) => `
                <button class="calendar-pick ${pick.statusClass} ${pick.directionClass}" type="button" data-ticker="${pick.ticker}" title="${pick.title}">
                  <strong>${pick.ticker}</strong>
                  <span>${pick.entryLabel}</span>
                  <span class="move">${formatMove(pick.predictedReturn)}</span>
                  <span class="live-price">${pick.livePriceLabel}</span>
                </button>
              `
                  )
                  .join("")
              : '<div class="no-signal">无A级信号</div>'
          }
        </div>
      </article>
    `);
  }

  calendarGrid.innerHTML = cells.join("");
  renderFilterSummary();
}

function buildDailyPicks(day, targetDate, today) {
  const date = new Date(calendarMonth.year, calendarMonth.monthIndex, day);
  const picks = stocks
    .map((stock, index) => {
      const eventBoost = ((day + index * 3) % 5 - 2) * 0.28;
      const weekdayBoost = targetDate.getDay() === 5 ? 0.18 : 0;
      const direction = getDirectionMeta(stock.ticker, day);
      const rawPrediction = Math.abs(basePredictions[stock.ticker] ?? 0) * direction.sign + eventBoost * direction.sign + weekdayBoost * direction.sign;
      const predictedReturn = clampPrediction(rawPrediction);
      const actualReturn = null;
      const risk = evaluateRisk(stock.ticker, predictedReturn, date);
      const entry = entryTriggerFor(stock.ticker, predictedReturn, formatDate(date));
      const liveQuote = currentQuotes[stock.ticker];
      const result = resolvePrediction(predictedReturn, actualReturn, targetDate, today);
      return {
        ticker: stock.ticker,
        predictedReturn,
        statusClass: result.statusClass,
        directionClass: predictedReturn < 0 ? "down" : "up",
        risk,
        direction,
        entryLabel: entry.price ? `${entry.operator}$${entry.price.toFixed(2)}` : "待行情",
        livePriceLabel: liveQuote?.price
          ? `现 $${liveQuote.price.toFixed(2)} · ${formatQuoteTime(liveQuote.quoteTime ?? quoteGeneratedAt)}`
          : "现价待更新",
        rankScore: Math.abs(predictedReturn) * (0.65 + risk.qualityScore) + direction.margin * 1.4,
        title: entry.price
          ? `${stock.ticker}: 当前价 ${liveQuote?.price ? `$${liveQuote.price.toFixed(2)}` : "待更新"}；${formatDate(targetDate)} 验证，A级信号；基准行情 ${entry.quoteDate}；${entry.direction === "long" ? "价格突破" : "价格跌破"} $${entry.price.toFixed(2)} 才入场，否则2个交易日后取消；目标区间 ${intervalText(predictedReturn)}，方向边际 ${direction.margin.toFixed(1)}，风控质量 ${(risk.qualityScore * 100).toFixed(0)}，${result.label}`
          : `${stock.ticker}: ${formatDate(targetDate)} 验证，A级信号；${entry.quoteDate} 尚无当日行情，暂不显示入场价；目标区间 ${intervalText(predictedReturn)}`
      };
    })
    .filter((pick) => Math.abs(pick.predictedReturn) >= highConfidenceGate.minAbs)
    .filter((pick) => !highConfidenceGate.enabled || Math.abs(pick.predictedReturn) >= highConfidenceGate.minAbs)
    .filter((pick) => !highConfidenceGate.enabled || pick.direction.margin >= highConfidenceGate.minDirectionMargin)
    .filter((pick) => !highConfidenceGate.enabled || pick.risk.qualityScore >= highConfidenceGate.minQuality)
    .sort((a, b) => b.rankScore - a.rankScore);

  return picks.slice(0, highConfidenceGate.enabled ? highConfidenceGate.maxPerDay : 5);
}

function evaluateRisk(ticker, predictedReturn, date) {
  const profile = riskProfiles[ticker] ?? { volumeStability: 55, stopPct: 8, eventDates: [] };
  const rewardRatio = Math.abs(predictedReturn) / profile.stopPct;
  const nearestEventDistance = Math.min(...profile.eventDates.map((dateKey) => Math.abs(daysBetween(parseDate(dateKey), date))));
  const inEventWindow = nearestEventDistance <= riskFilterState.eventWindow;
  const eventScore = riskFilterState.avoidEarnings ? Math.min(1, nearestEventDistance / riskFilterState.eventWindow) : 1;
  const volumeScore = riskFilterState.requireVolume ? Math.min(1, profile.volumeStability / riskFilterState.minVolume) : 1;
  const rewardScore = riskFilterState.requireReward ? Math.min(1, rewardRatio / riskFilterState.minReward) : 1;
  const qualityScore =
    eventScore * riskFilterState.weights.event +
    volumeScore * riskFilterState.weights.volume +
    rewardScore * riskFilterState.weights.reward;
  const reasons = [];

  if (riskFilterState.avoidEarnings && inEventWindow) {
    reasons.push("事件扣分");
  }
  if (riskFilterState.requireVolume && profile.volumeStability < riskFilterState.minVolume) {
    reasons.push("量能扣分");
  }
  if (riskFilterState.requireReward && rewardRatio < riskFilterState.minReward) {
    reasons.push("盈亏比扣分");
  }

  return {
    reasons,
    qualityScore,
    eventScore,
    volumeScore,
    rewardScore,
    rewardRatio,
    stopPct: profile.stopPct,
    volumeStability: profile.volumeStability,
    inEventWindow
  };
}

function entryTriggerFor(ticker, predictedReturn, dateKey) {
  const bars = dailyBars[ticker] ?? [];
  const dayBar = bars.find((bar) => bar.date === dateKey);
  const direction = predictedReturn >= 0 ? "long" : "short";

  if (!dayBar) {
    return {
      direction,
      quoteDate: dateKey,
      quoteIsLive: false,
      operator: direction === "long" ? ">" : "<",
      price: null
    };
  }

  return {
    direction,
    quoteDate: dayBar.date,
    quoteIsLive: true,
    operator: direction === "long" ? ">" : "<",
    price: direction === "long" ? dayBar.high : dayBar.low
  };
}


function getDirectionMeta(ticker, day) {
  const profile = riskProfiles[ticker];
  const shortTerm = profile.m5 + ((day % 5) - 2) * 0.35;
  const mediumTerm = profile.m10 + ((day % 7) - 3) * 0.2;
  const score =
    shortTerm * directionRule.m5 +
    mediumTerm * directionRule.m10 +
    (directionRule.bias[profile.group] ?? 0);
  return {
    score,
    margin: Math.abs(score - directionRule.threshold),
    sign: score >= directionRule.threshold ? 1 : -1
  };
}

function getMonthlyFilterStats() {
  const daysInMonth = new Date(calendarMonth.year, calendarMonth.monthIndex + 1, 0).getDate();
  let raw = 0;
  let penalized = 0;
  let eventPenalized = 0;
  let volumePenalized = 0;
  let rewardPenalized = 0;

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(calendarMonth.year, calendarMonth.monthIndex, day);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    if (date > parseDate(calendarMonth.today)) continue;
    stocks.forEach((stock, index) => {
      const targetDate = addTradingDays(date, 10);
      const eventBoost = ((day + index * 3) % 5 - 2) * 0.28;
      const weekdayBoost = targetDate.getDay() === 5 ? 0.18 : 0;
      const predictedReturn = clampPrediction((basePredictions[stock.ticker] ?? 0) + eventBoost + weekdayBoost);
      if (Math.abs(predictedReturn) < highConfidenceGate.minAbs) return;
      raw += 1;
      const risk = evaluateRisk(stock.ticker, predictedReturn, date);
      if (!risk.reasons.length) return;
      penalized += 1;
      if (risk.reasons.includes("事件扣分")) eventPenalized += 1;
      if (risk.reasons.includes("量能扣分")) volumePenalized += 1;
      if (risk.reasons.includes("盈亏比扣分")) rewardPenalized += 1;
    });
  }

  return { raw, penalized, eventPenalized, volumePenalized, rewardPenalized };
}

function renderFilterSummary() {
  const stats = getMonthlyFilterStats();
  const signalDays = Array.from(calendarGrid.querySelectorAll(".day-cell:not(.is-weekend)")).filter((cell) => cell.querySelector(".calendar-pick")).length;
  const signalCount = calendarGrid.querySelectorAll(".calendar-pick").length;
  const quoteText = barsGeneratedAt ? `逐日行情更新 ${formatGeneratedAt(barsGeneratedAt)}` : quoteGeneratedAt ? `报价更新 ${formatGeneratedAt(quoteGeneratedAt)}` : "行情未更新";
  filterSummary.textContent = `入场确认型：截至 ${calendarMonth.today} 已生成A级信号 ${signalCount} 个，覆盖 ${signalDays} 天；${quoteText}；候选 ${stats.raw} 个，扣分 ${stats.penalized} 个`;
}

function resolvePrediction(predictedReturn, actualReturn, targetDate, today) {
  if (targetDate > today || actualReturn === null) {
    return { label: "等待验证", statusClass: "pending" };
  }

  const hit = predictedReturn >= 0 ? actualReturn >= predictedReturn : actualReturn <= predictedReturn;
  const deviation = Math.abs(actualReturn - predictedReturn);
  const level = deviation >= 2 ? 3 : deviation >= 1 ? 2 : 1;
  return {
    label: hit ? `达标，实际 ${formatMove(actualReturn)}` : `未达标，实际 ${formatMove(actualReturn)}`,
    statusClass: `${hit ? "hit" : "miss"}-${level}`
  };
}

function addTradingDays(date, tradingDays) {
  const result = new Date(date);
  let added = 0;
  while (added < tradingDays) {
    result.setDate(result.getDate() + 1);
    if (result.getDay() !== 0 && result.getDay() !== 6) {
      added += 1;
    }
  }
  return result;
}

function parseDate(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function sameDate(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function daysBetween(a, b) {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((a - b) / oneDay);
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatShortDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatGeneratedAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10);
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatQuoteTime(value) {
  if (!value) return "待更新";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "待更新";
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function applyLatestTradingDate() {
  const latestDate = Object.values(dailyBars)
    .flat()
    .map((bar) => bar.date)
    .filter(Boolean)
    .sort()
    .at(-1);

  if (!latestDate) return;

  const latest = parseDate(latestDate);
  calendarMonth.year = latest.getFullYear();
  calendarMonth.monthIndex = latest.getMonth();
  calendarMonth.label = `${latest.getFullYear()}年${latest.getMonth() + 1}月`;
  calendarMonth.today = latestDate;
}

function roundToOne(value) {
  return Math.round(value * 10) / 10;
}

function clampPrediction(value) {
  return roundToOne(Math.max(-19.8, Math.min(19.8, value)));
}

function formatMove(value) {
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function intervalText(value) {
  const sign = value >= 0 ? "+" : "-";
  return `${sign}6% 到 ${formatMove(value)}`;
}

function renderStockList() {
  const visibleStocks = getFilteredStocks();
  if (!visibleStocks.some((stock) => stock.ticker === activeTicker)) {
    activeTicker = visibleStocks[0]?.ticker ?? stocks[0].ticker;
  }

  stockList.innerHTML = visibleStocks
    .map(
      (stock) => `
        <button class="stock-card ${stock.ticker === activeTicker ? "is-active" : ""}" type="button" data-ticker="${stock.ticker}">
          <div class="stock-top">
            <div>
              <span class="ticker">${stock.ticker}</span>
              <span class="company">${stock.company}</span>
            </div>
            <span class="impact"><strong>${stock.score}</strong>${stock.impact}</span>
          </div>
          <div class="stock-live">
            <strong>${currentQuotes[stock.ticker]?.price ? `$${currentQuotes[stock.ticker].price.toFixed(2)}` : "待更新"}</strong>
            <span>${currentQuotes[stock.ticker]?.quoteTime ? formatQuoteTime(currentQuotes[stock.ticker].quoteTime) : "当前行情待更新"}</span>
          </div>
          <p>${stock.summary}</p>
          <div class="tags">
            ${stock.filters.map((filter) => `<span class="tag">${formatFilter(filter)}</span>`).join("")}
          </div>
        </button>
      `
    )
    .join("");
}

function renderDetail() {
  const stock = stocks.find((item) => item.ticker === activeTicker) ?? stocks[0];
  detailGroup.textContent = stock.group;
  detailName.textContent = `${stock.ticker} ${stock.company}`;
  detailScore.textContent = stock.score;
  detailThesis.textContent = stock.thesis;

  timelineTrack.innerHTML = stock.timeline
    .map((value, index) => {
      const hue = value >= 65 ? "var(--green)" : value >= 50 ? "var(--blue)" : "var(--amber)";
      return `<div class="bar" data-day="D${index + 1}" style="height:${value}%;background:${hue}" title="D${index + 1}: ${value}%"></div>`;
    })
    .join("");

  scenarioGrid.innerHTML = stock.scenarios
    .map(
      (scenario) => `
        <article class="scenario ${scenario.tone}">
          <strong>${scenario.label}</strong>
          <span class="prob">${scenario.prob}%</span>
          <p>${scenario.copy}</p>
        </article>
      `
    )
    .join("");

  evidenceList.innerHTML = stock.evidence.map((item) => `<li>${item}</li>`).join("");
  validationList.innerHTML = stock.validation.map((item) => `<li>${item}</li>`).join("");
  headlineList.innerHTML = `<div class="headline-list">${stock.headlines.map((item) => `<div class="headline">${item}</div>`).join("")}</div>`;
}

function formatFilter(filter) {
  const names = {
    tech: "热门科技",
    resource: "资源股",
    global500: "全球500强",
    highImpact: "高冲击"
  };
  return names[filter] ?? filter;
}

document.querySelectorAll(".chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".chip").forEach((item) => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
    renderStockList();
    renderDetail();
  });
});

[filterEarnings, filterVolume, filterReward, volumeThreshold, rewardThreshold].forEach((control) => {
  control.addEventListener("input", () => {
    riskFilterState.avoidEarnings = filterEarnings.checked;
    riskFilterState.requireVolume = filterVolume.checked;
    riskFilterState.minVolume = Number(volumeThreshold.value);
    riskFilterState.requireReward = filterReward.checked;
    riskFilterState.minReward = Number(rewardThreshold.value);
    volumeValue.textContent = String(riskFilterState.minVolume);
    rewardValue.textContent = riskFilterState.minReward.toFixed(1);
    renderCalendar();
  });
});

stockList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticker]");
  if (!button) return;
  activeTicker = button.dataset.ticker;
  renderStockList();
  renderDetail();
});

calendarGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticker]");
  if (!button) return;
  activeTicker = button.dataset.ticker;
  renderStockList();
  renderDetail();
});

async function loadCurrentQuotes() {
  try {
    const response = await fetch("./current-quotes.json", { cache: "no-store" });
    if (!response.ok) throw new Error("quote file missing");
    const payload = await response.json();
    currentQuotes = payload.quotes ?? {};
    quoteGeneratedAt = payload.generatedAt ?? null;
    renderCalendar();
    renderStockList();
  } catch (error) {
    currentQuotes = {};
    quoteGeneratedAt = null;
    renderCalendar();
    renderStockList();
  }
}

async function loadDailyBars() {
  try {
    const response = await fetch("./june-price-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("daily bars missing");
    const payload = await response.json();
    dailyBars = payload.bars ?? {};
    barsGeneratedAt = payload.generatedAt ?? null;
    applyLatestTradingDate();
    renderCalendar();
  } catch (error) {
    dailyBars = {};
    barsGeneratedAt = null;
    renderCalendar();
  }
}

renderCalendar();
renderStockList();
renderDetail();
loadCurrentQuotes();
loadDailyBars();
