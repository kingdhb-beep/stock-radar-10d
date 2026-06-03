import { writeFile } from "node:fs/promises";

const tickers = ["IONQ", "RGTI", "QBTS", "OKLO", "SMR", "CEG", "STX", "WDC", "MU", "HOOD", "MSTR", "COIN", "CORZ", "BE", "PLTR", "TSLA", "ENPH", "RIVN", "TSM", "NVDA", "FCX", "XOM", "WMT"];
const now = new Date();
const periodStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
const periodEnd = new Date(now);
periodEnd.setUTCDate(periodEnd.getUTCDate() + 3);

const period1 = Math.floor(periodStart.getTime() / 1000);
const period2 = Math.floor(periodEnd.getTime() / 1000);

async function fetchBars(ticker) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?period1=${period1}&period2=${period2}&interval=1d`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${ticker} ${response.status}`);
  const payload = await response.json();
  const result = payload.chart?.result?.[0];
  const quote = result?.indicators?.quote?.[0];
  if (!result || !quote) throw new Error(`${ticker} missing chart`);

  return result.timestamp
    .map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString().slice(0, 10),
      open: quote.open[index],
      high: quote.high[index],
      low: quote.low[index],
      close: quote.close[index],
      volume: quote.volume[index]
    }))
    .filter((row) => Number.isFinite(row.close) && Number.isFinite(row.high) && Number.isFinite(row.low));
}

const bars = {};
for (const ticker of tickers) {
  bars[ticker] = await fetchBars(ticker);
}

await writeFile("june-price-data.json", JSON.stringify({ generatedAt: new Date().toISOString(), periodStart: periodStart.toISOString().slice(0, 10), bars }, null, 2));
console.log(`saved ${Object.keys(bars).length} tickers`);
