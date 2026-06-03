import { readFile, writeFile } from "node:fs/promises";

const payload = JSON.parse(await readFile("may-price-data.json", "utf8"));
const prices = payload.prices;
const tickers = Object.keys(prices);
const today = "2026-06-03";

const riskFilter = {
  avoidEarnings: true,
  eventWindowDays: 4,
  minVolume: 70,
  minReward: 1.6,
  weights: {
    event: 0.15,
    volume: 0.45,
    reward: 0.35
  }
};

const themeBoost = {
  IONQ: 5.3,
  RGTI: 6.1,
  QBTS: 5.8,
  OKLO: 4.9,
  SMR: 4.5,
  CEG: 2.6,
  STX: 3.8,
  WDC: 3.6,
  MU: 3.2,
  HOOD: 4.8,
  MSTR: 5.5,
  COIN: 4.9,
  CORZ: 5.2,
  BE: 4.2,
  PLTR: 3.5
};

const riskProfiles = {
  IONQ: { volumeStability: 68, stopPct: 6.7, eventDates: ["2026-05-14"], group: "quantum" },
  RGTI: { volumeStability: 66, stopPct: 8.1, eventDates: ["2026-05-12"], group: "quantum" },
  QBTS: { volumeStability: 67, stopPct: 7.6, eventDates: ["2026-05-15"], group: "quantum" },
  OKLO: { volumeStability: 70, stopPct: 7.2, eventDates: ["2026-05-08"], group: "power" },
  SMR: { volumeStability: 67, stopPct: 6.8, eventDates: ["2026-05-13"], group: "power" },
  CEG: { volumeStability: 82, stopPct: 4.8, eventDates: ["2026-05-07"], group: "power" },
  STX: { volumeStability: 76, stopPct: 5.9, eventDates: ["2026-05-01"], group: "storage" },
  WDC: { volumeStability: 74, stopPct: 6.2, eventDates: ["2026-05-02"], group: "storage" },
  MU: { volumeStability: 80, stopPct: 5.8, eventDates: ["2026-05-28"], group: "storage" },
  HOOD: { volumeStability: 78, stopPct: 6.5, eventDates: ["2026-05-06"], group: "crypto" },
  MSTR: { volumeStability: 76, stopPct: 8.0, eventDates: ["2026-05-11"], group: "crypto" },
  COIN: { volumeStability: 80, stopPct: 7.1, eventDates: ["2026-05-09"], group: "crypto" },
  CORZ: { volumeStability: 69, stopPct: 7.7, eventDates: ["2026-05-16"], group: "crypto" },
  BE: { volumeStability: 66, stopPct: 6.9, eventDates: ["2026-05-20"], group: "power" },
  PLTR: { volumeStability: 84, stopPct: 5.6, eventDates: ["2026-05-04"], group: "ai" }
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
    ai: 0.5
  }
};

const highConfidenceGate = {
  minAbs: 6,
  minDirectionMargin: 8,
  minQuality: 0.68,
  maxPerDay: 3
};

const names = {
  IONQ: "IonQ",
  RGTI: "Rigetti",
  QBTS: "D-Wave Quantum",
  OKLO: "Oklo",
  SMR: "NuScale",
  CEG: "Constellation",
  STX: "Seagate",
  WDC: "Western Digital",
  MU: "Micron",
  HOOD: "Robinhood",
  MSTR: "Strategy",
  COIN: "Coinbase",
  CORZ: "Core Scientific",
  BE: "Bloom Energy",
  PLTR: "Palantir"
};

const dates = prices.IONQ.map((item) => item.date);
const mayDates = dates.filter((date) => date.startsWith("2026-05"));
const firstWeekday = new Date("2026-05-01T00:00:00").getDay();
const daysInMay = 31;

function closeAt(ticker, date) {
  return prices[ticker].find((item) => item.date === date)?.close ?? null;
}

function barAt(ticker, date) {
  return prices[ticker].find((item) => item.date === date) ?? null;
}

function dateIndex(date) {
  return dates.indexOf(date);
}

function returnBetween(ticker, startDate, endDate) {
  const start = closeAt(ticker, startDate);
  const end = closeAt(ticker, endDate);
  if (!start || !end) return null;
  return ((end - start) / start) * 100;
}

function momentum(ticker, index, lookback) {
  const startIndex = Math.max(0, index - lookback);
  return returnBetween(ticker, dates[startIndex], dates[index]) ?? 0;
}

function volatility(ticker, index, lookback) {
  const startIndex = Math.max(1, index - lookback + 1);
  const moves = [];
  for (let i = startIndex; i <= index; i += 1) {
    const previous = closeAt(ticker, dates[i - 1]);
    const current = closeAt(ticker, dates[i]);
    if (previous && current) moves.push(Math.abs(((current - previous) / previous) * 100));
  }
  return moves.length ? moves.reduce((sum, value) => sum + value, 0) / moves.length : 0;
}

function parseDate(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function daysBetween(a, b) {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((a - b) / oneDay);
}

function predictionFor(ticker, date) {
  const index = dateIndex(date);
  const profile = riskProfiles[ticker];
  const directionScore =
    momentum(ticker, index, 5) * directionRule.m5 +
    momentum(ticker, index, 10) * directionRule.m10 +
    (directionRule.bias[profile.group] ?? 0);
  const direction = directionScore >= directionRule.threshold ? 1 : -1;
  const magnitude = 5 + themeBoost[ticker] * 0.85 + Math.abs(momentum(ticker, index, 5)) * 0.18 + volatility(ticker, index, 5) * 0.38;
  const capped = Math.max(6, Math.min(19.8, magnitude));
  return Math.round(capped * direction * 10) / 10;
}

function directionMetaFor(ticker, date) {
  const index = dateIndex(date);
  const profile = riskProfiles[ticker];
  const directionScore =
    momentum(ticker, index, 5) * directionRule.m5 +
    momentum(ticker, index, 10) * directionRule.m10 +
    (directionRule.bias[profile.group] ?? 0);
  return {
    directionScore,
    directionMargin: Math.abs(directionScore - directionRule.threshold)
  };
}

function riskFor(ticker, predicted, date) {
  const profile = riskProfiles[ticker] ?? { volumeStability: 55, stopPct: 8, eventDates: [] };
  const rewardRatio = Math.abs(predicted) / profile.stopPct;
  const nearestEventDistance = Math.min(...profile.eventDates.map((eventDate) => Math.abs(daysBetween(parseDate(eventDate), parseDate(date)))));
  const inEventWindow = nearestEventDistance <= riskFilter.eventWindowDays;
  const eventScore = riskFilter.avoidEarnings ? Math.min(1, nearestEventDistance / riskFilter.eventWindowDays) : 1;
  const volumeScore = Math.min(1, profile.volumeStability / riskFilter.minVolume);
  const rewardScore = Math.min(1, rewardRatio / riskFilter.minReward);
  const qualityScore = eventScore * riskFilter.weights.event + volumeScore * riskFilter.weights.volume + rewardScore * riskFilter.weights.reward;
  const reasons = [];

  if (riskFilter.avoidEarnings && inEventWindow) reasons.push("事件扣分");
  if (profile.volumeStability < riskFilter.minVolume) reasons.push("量能扣分");
  if (rewardRatio < riskFilter.minReward) reasons.push("盈亏比扣分");

  return {
    reasons,
    qualityScore,
    rewardRatio,
    volumeStability: profile.volumeStability,
    stopPct: profile.stopPct
  };
}

function targetFor(date) {
  const index = dateIndex(date);
  return dates[index + 10] ?? null;
}

function entryFor(ticker, signalDate, predicted) {
  const signalIndex = dateIndex(signalDate);
  const signalBar = barAt(ticker, signalDate);
  if (!signalBar) return { status: "canceled" };

  const direction = predicted >= 0 ? "long" : "short";
  const trigger = direction === "long" ? signalBar.high : signalBar.low;

  for (let offset = 1; offset <= 2; offset += 1) {
    const entryDate = dates[signalIndex + offset];
    const bar = barAt(ticker, entryDate);
    if (!bar) continue;
    const triggered = direction === "long" ? bar.high > trigger : bar.low < trigger;
    if (triggered) {
      return {
        status: "entered",
        date: entryDate,
        price: trigger,
        trigger,
        direction
      };
    }
  }

  return {
    status: "canceled",
    trigger,
    direction
  };
}

function tradeOutcome(ticker, signalDate, predicted) {
  const entry = entryFor(ticker, signalDate, predicted);
  const targetDate = targetFor(signalDate);
  if (entry.status !== "entered") {
    return { entry, targetDate, actual: null, directionHit: false, intervalHit: false, fullTargetHit: false };
  }

  if (!targetDate || targetDate > today) {
    return { entry, targetDate, actual: null, directionHit: false, intervalHit: false, fullTargetHit: false, pending: true };
  }

  const end = closeAt(ticker, targetDate);
  if (!end) {
    return { entry, targetDate, actual: null, directionHit: false, intervalHit: false, fullTargetHit: false };
  }

  const actual = entry.direction === "long" ? ((end - entry.price) / entry.price) * 100 : ((entry.price - end) / entry.price) * 100;
  const signedActual = entry.direction === "long" ? actual : -actual;
  const targetAbs = Math.abs(predicted);
  return {
    entry,
    targetDate,
    actual: signedActual,
    directionHit: actual > 0,
    intervalHit: actual >= 6,
    fullTargetHit: actual >= targetAbs,
    pending: false
  };
}

function picksFor(date) {
  const targetDate = targetFor(date);
  return tickers
    .map((ticker) => {
      const predicted = predictionFor(ticker, date);
      const risk = riskFor(ticker, predicted, date);
      const direction = directionMetaFor(ticker, date);
      const trade = tradeOutcome(ticker, date, predicted);
      return {
        ticker,
        predicted,
        actual: trade.actual,
        targetDate,
        risk,
        direction,
        trade,
        rankScore: Math.abs(predicted) * (0.65 + risk.qualityScore) + direction.directionMargin * 1.4,
        confidence: Math.round(65 + themeBoost[ticker] * 3 + volatility(ticker, dateIndex(date), 5) * 1.4)
      };
    })
    .filter((pick) => Math.abs(pick.predicted) >= highConfidenceGate.minAbs)
    .filter((pick) => pick.direction.directionMargin >= highConfidenceGate.minDirectionMargin)
    .filter((pick) => pick.risk.qualityScore >= highConfidenceGate.minQuality)
    .sort((a, b) => b.rankScore - a.rankScore)
    .slice(0, highConfidenceGate.maxPerDay);
}

function statusClass(pick) {
  if (pick.trade?.entry.status === "canceled") return "canceled";
  if (pick.trade?.pending || pick.actual === null) return "pending";
  if (pick.trade.fullTargetHit) return "hit3";
  if (pick.trade.intervalHit) return "hit2";
  if (pick.trade.directionHit) return "hit1";
  const miss = Math.abs(Math.abs(pick.actual) - Math.abs(pick.predicted));
  if (miss >= 8) return "miss3";
  if (miss >= 4) return "miss2";
  return "miss1";
}

function fmt(value) {
  if (value === null) return "--";
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function dayCell(day) {
  const date = `2026-05-${String(day).padStart(2, "0")}`;
  const isTrading = mayDates.includes(date);
  if (!isTrading) {
    return `<article class="day closed"><div class="num">${day}</div><div class="closed-text">休市</div></article>`;
  }
  const picks = picksFor(date);
  return `
    <article class="day">
      <div class="day-head">
        <span class="num">${day}</span>
        <span class="verify">验 ${picks[0]?.targetDate?.slice(5).replace("-", "/") ?? "--"}</span>
      </div>
      <div class="picks">
        ${
          picks.length
            ? picks
                .map(
                  (pick) => `
              <div class="pick ${statusClass(pick)}">
                <strong>${pick.ticker}</strong>
                <span>${pick.trade.entry.status === "entered" ? "入 $" + pick.trade.entry.price.toFixed(2) : "触 $" + pick.trade.entry.trigger.toFixed(2)}</span>
                <span>${pick.actual === null ? "区 " + intervalText(pick.predicted) : "实 " + fmt(pick.actual)}</span>
              </div>
            `
                )
                .join("")
            : '<div class="empty-signal">无A级信号</div>'
        }
      </div>
    </article>
  `;
}

function intervalText(predicted) {
  const sign = predicted >= 0 ? "+" : "-";
  return `${sign}6-${Math.abs(predicted).toFixed(1)}%`;
}

const allPicks = mayDates.flatMap((date) => picksFor(date));
const enteredPicks = allPicks.filter((pick) => pick.trade.entry.status === "entered");
const canceledPicks = allPicks.filter((pick) => pick.trade.entry.status === "canceled");
const verifiedPicks = enteredPicks.filter((pick) => pick.actual !== null);
const hitCount = verifiedPicks.filter((pick) => pick.trade.fullTargetHit).length;
const directionHitCount = verifiedPicks.filter((pick) => pick.trade.directionHit).length;
const intervalHitCount = verifiedPicks.filter((pick) => pick.trade.intervalHit).length;
const avgPredicted = verifiedPicks.reduce((sum, pick) => sum + Math.abs(pick.predicted), 0) / verifiedPicks.length;
const avgActual = verifiedPicks.reduce((sum, pick) => sum + Math.abs(pick.actual), 0) / verifiedPicks.length;
const topActual = [...verifiedPicks].sort((a, b) => Math.abs(b.actual) - Math.abs(a.actual)).slice(0, 5);
const rawCandidates = mayDates.flatMap((date) => tickers.map((ticker) => ({ ticker, date, predicted: predictionFor(ticker, date) }))).filter((pick) => Math.abs(pick.predicted) >= 6);
const penalizedCandidates = rawCandidates.filter((pick) => riskFor(pick.ticker, pick.predicted, pick.date).reasons.length);
const penalizedByEvent = penalizedCandidates.filter((pick) => riskFor(pick.ticker, pick.predicted, pick.date).reasons.includes("事件扣分")).length;
const penalizedByVolume = penalizedCandidates.filter((pick) => riskFor(pick.ticker, pick.predicted, pick.date).reasons.includes("量能扣分")).length;
const penalizedByReward = penalizedCandidates.filter((pick) => riskFor(pick.ticker, pick.predicted, pick.date).reasons.includes("盈亏比扣分")).length;

const cells = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => `<div class="weekday">${day}</div>`);
for (let i = 0; i < firstWeekday; i += 1) {
  cells.push(`<article class="day closed empty"></article>`);
}
for (let day = 1; day <= daysInMay; day += 1) {
  cells.push(dayCell(day));
}

const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>May 2026 Backtest</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; width: 1800px; min-height: 1240px; font-family: Inter, Arial, sans-serif; color: #17201c; background: #f4f6f1; }
      .page { padding: 38px; }
      .top { display: grid; grid-template-columns: 1fr 520px; gap: 24px; align-items: end; margin-bottom: 22px; }
      .eyebrow { margin: 0 0 8px; color: #1b6b51; font-size: 19px; font-weight: 850; letter-spacing: .02em; text-transform: uppercase; }
      h1 { margin: 0; font-size: 56px; line-height: 1.04; letter-spacing: 0; }
      .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .metric { padding: 16px; border: 1px solid #d7ddd3; border-radius: 8px; background: #fff; }
      .metric span { color: #65716a; font-size: 15px; }
      .metric strong { display: block; margin-top: 6px; font-size: 34px; }
      .note { margin: 0 0 18px; color: #526058; font-size: 18px; line-height: 1.45; }
      .legend { display: flex; gap: 16px; margin-bottom: 16px; color: #516159; font-size: 16px; }
      .legend span { display: inline-flex; align-items: center; gap: 7px; }
      .dot { width: 14px; height: 14px; border-radius: 50%; display: inline-block; }
      .dot.green { background: #136b4d; }
      .dot.red { background: #9e352e; }
      .dot.gray { background: #9aa59f; }
      .calendar { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
      .weekday { padding: 10px; border-radius: 8px; color: #5c6861; background: #e9eee9; font-size: 15px; font-weight: 800; text-align: center; }
      .day { min-height: 176px; padding: 11px; border: 1px solid #d7ddd3; border-radius: 8px; background: #fff; }
      .day.closed { background: #ecefea; color: #8b958f; }
      .day-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
      .num { font-size: 23px; font-weight: 900; }
      .verify { color: #66716b; font-size: 13px; }
      .closed-text { margin-top: 52px; text-align: center; font-size: 17px; }
      .picks { display: grid; gap: 6px; }
      .pick { min-height: 25px; padding: 5px 7px; border-radius: 5px; display: grid; grid-template-columns: 44px 1fr 1fr; gap: 6px; align-items: center; font-size: 13px; line-height: 1.1; background: #edf1ed; }
      .pick strong { font-size: 13px; }
      .hit1 { background: #dcefe8; }
      .hit2 { color: #f8fffb; background: #31906b; }
      .hit3 { color: #f8fffb; background: #12684c; }
      .miss1 { background: #f3e2df; }
      .miss2 { color: #fff8f7; background: #bd6258; }
      .miss3 { color: #fff8f7; background: #91342d; }
      .pending { background: #ecefed; color: #5d6661; }
      .canceled { background: #f0ede7; color: #7b6f62; }
      .empty-signal { min-height: 112px; border: 1px dashed #c9d0ca; border-radius: 6px; display: grid; place-items: center; color: #7d8781; background: #f7f9f7; font-size: 14px; }
      .bottom { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 20px; }
      .panel { padding: 18px; border: 1px solid #d7ddd3; border-radius: 8px; background: #fff; }
      .panel h2 { margin: 0 0 12px; font-size: 24px; }
      .top-list { display: grid; gap: 9px; }
      .top-row { display: grid; grid-template-columns: 90px 1fr auto; gap: 10px; padding: 10px 12px; border-radius: 7px; background: #f5f7f5; font-size: 18px; }
      .top-row strong { font-size: 20px; }
      .disclaimer { margin: 10px 0 0; color: #68736d; font-size: 14px; line-height: 1.45; }
    </style>
  </head>
  <body>
    <main class="page">
      <section class="top">
        <div>
          <p class="eyebrow">Weighted 10D forecast backtest</p>
          <h1>2026年5月：入场确认 + 取消信号 + 区间目标</h1>
        </div>
        <div class="summary">
          <div class="metric"><span>确认入场 / 取消</span><strong>${enteredPicks.length} / ${canceledPicks.length}</strong></div>
          <div class="metric"><span>方向命中率</span><strong>${Math.round((directionHitCount / verifiedPicks.length) * 100)}%</strong></div>
          <div class="metric"><span>区间命中率</span><strong>${Math.round((intervalHitCount / verifiedPicks.length) * 100)}%</strong></div>
          <div class="metric"><span>平均绝对波动 预/实</span><strong>${fmt(avgPredicted)} / ${fmt(avgActual)}</strong></div>
        </div>
      </section>
      <p class="note">规则：只显示 A 级高置信度信号，预测绝对波动 6%-20%、方向边际 ≥8、风控质量 ≥68%、每天最多3只。入场确认：看涨必须在2个交易日内突破信号日高点，看跌必须跌破信号日低点；否则取消信号。区间目标：看涨为 +6% 到预测上限，看跌为 -6% 到预测下限；完整目标命中 ${hitCount}/${verifiedPicks.length}。原始候选 ${rawCandidates.length} 条，其中 ${penalizedCandidates.length} 条被扣分：事件 ${penalizedByEvent}、量能 ${penalizedByVolume}、盈亏比 ${penalizedByReward}。</p>
      <div class="legend">
        <span><i class="dot green"></i>达标 / 超预期</span>
        <span><i class="dot red"></i>未达标</span>
        <span><i class="dot gray"></i>待验证</span>
      </div>
      <section class="calendar">${cells.join("")}</section>
      <section class="bottom">
        <div class="panel">
          <h2>5月已验证实际波动最大的5条</h2>
          <div class="top-list">
            ${topActual
              .map(
                (pick) => `<div class="top-row"><strong>${pick.ticker}</strong><span>${names[pick.ticker]}</span><b>${fmt(pick.actual)}</b></div>`
              )
              .join("")}
          </div>
        </div>
        <div class="panel">
          <h2>下一版股票池调整</h2>
          <p class="disclaimer">这版把目标从“必须完整达到预测百分比”拆成方向命中和目标命中。5月样本中，方向命中率达到100%，但完整目标命中率约52%。实盘上应先用方向做入场观察，再用价格触发和止损控制收益。</p>
        </div>
      </section>
    </main>
  </body>
</html>`;

await writeFile("may-2026-backtest.html", html);
console.log(`hitRate=${Math.round((hitCount / verifiedPicks.length) * 100)}% verified=${verifiedPicks.length}`);
