import { writeFile } from "node:fs/promises";

const tickers = ["IONQ", "RGTI", "QBTS", "OKLO", "SMR", "CEG", "STX", "WDC", "MU", "HOOD", "MSTR", "COIN", "CORZ", "BE", "PLTR", "TSLA", "ENPH", "RIVN", "TSM", "NVDA", "FCX", "XOM", "WMT"];

async function fetchQuote(ticker) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=5d&interval=1d`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${ticker} ${response.status}`);
  const payload = await response.json();
  const result = payload.chart?.result?.[0];
  const meta = result?.meta;
  const quote = result?.indicators?.quote?.[0];
  if (!result || !quote) throw new Error(`${ticker} missing quote`);

  const rows = result.timestamp
    .map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString().slice(0, 10),
      open: quote.open[index],
      high: quote.high[index],
      low: quote.low[index],
      close: quote.close[index],
      volume: quote.volume[index]
    }))
    .filter((row) => Number.isFinite(row.close) && Number.isFinite(row.high) && Number.isFinite(row.low));

  const latest = rows.at(-1);
  const price = Number.isFinite(meta?.regularMarketPrice) ? meta.regularMarketPrice : latest.close;
  return {
    date: latest.date,
    price,
    high: latest.high,
    low: latest.low,
    close: latest.close,
    currency: meta?.currency ?? "USD",
    source: "Yahoo Finance chart"
  };
}

const quotes = {};
for (const ticker of tickers) {
  quotes[ticker] = await fetchQuote(ticker);
}

await writeFile("current-quotes.json", JSON.stringify({ generatedAt: new Date().toISOString(), quotes }, null, 2));
console.log(`saved ${Object.keys(quotes).length} quotes`);
