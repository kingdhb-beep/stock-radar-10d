import { writeFile } from "node:fs/promises";

const tickers = ["IONQ", "RGTI", "QBTS", "OKLO", "SMR", "CEG", "STX", "WDC", "MU", "HOOD", "MSTR", "COIN", "CORZ", "BE", "PLTR"];
const period1 = Math.floor(new Date("2026-04-25T00:00:00Z").getTime() / 1000);
const period2 = Math.floor(new Date("2026-06-04T00:00:00Z").getTime() / 1000);

async function fetchChart(ticker) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?period1=${period1}&period2=${period2}&interval=1d`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${ticker} ${response.status}`);
  }
  const payload = await response.json();
  const result = payload.chart?.result?.[0];
  if (!result) {
    throw new Error(`${ticker} missing chart result`);
  }
  const quote = result.indicators.quote[0];
  return result.timestamp
    .map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString().slice(0, 10),
      open: quote.open[index],
      high: quote.high[index],
      low: quote.low[index],
      close: quote.close[index],
      volume: quote.volume[index]
    }))
    .filter((item) => Number.isFinite(item.close) && Number.isFinite(item.high) && Number.isFinite(item.low));
}

const prices = {};
for (const ticker of tickers) {
  prices[ticker] = await fetchChart(ticker);
}

await writeFile("may-price-data.json", JSON.stringify({ generatedAt: new Date().toISOString(), prices }, null, 2));
console.log(`saved ${Object.keys(prices).length} tickers`);
