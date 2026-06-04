import { writeFile } from "node:fs/promises";

const tickers = ["IONQ", "RGTI", "QBTS", "OKLO", "SMR", "CEG", "STX", "WDC", "MU", "HOOD", "MSTR", "COIN", "CORZ", "BE", "PLTR", "TSLA", "ENPH", "RIVN", "TSM", "NVDA", "FCX", "XOM", "WMT"];

async function fetchQuote(ticker) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=1d&interval=1m&includePrePost=true`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${ticker} ${response.status}`);
  const payload = await response.json();
  const result = payload.chart?.result?.[0];
  const meta = result?.meta;
  const quote = result?.indicators?.quote?.[0];
  if (!result || !quote) throw new Error(`${ticker} missing quote`);

  const rows = result.timestamp
    .map((timestamp, index) => ({
      timestamp,
      open: quote.open[index],
      high: quote.high[index],
      low: quote.low[index],
      close: quote.close[index],
      volume: quote.volume[index]
    }))
    .filter((row) => Number.isFinite(row.close));

  const latest = rows.at(-1);
  const price = latest.close;
  const quoteTimestamp = latest.timestamp ?? meta?.regularMarketTime;
  return {
    date: new Date(quoteTimestamp * 1000).toISOString().slice(0, 10),
    quoteTime: new Date(quoteTimestamp * 1000).toISOString(),
    price,
    high: Number.isFinite(meta?.regularMarketDayHigh) ? meta.regularMarketDayHigh : latest.high,
    low: Number.isFinite(meta?.regularMarketDayLow) ? meta.regularMarketDayLow : latest.low,
    close: latest.close,
    marketState: meta?.marketState ?? "UNKNOWN",
    currency: meta?.currency ?? "USD",
    source: "Yahoo Finance chart (may be delayed)"
  };
}

const quotes = {};
for (const ticker of tickers) {
  quotes[ticker] = await fetchQuote(ticker);
}

await writeFile("current-quotes.json", JSON.stringify({ generatedAt: new Date().toISOString(), quotes }, null, 2));
console.log(`saved ${Object.keys(quotes).length} quotes`);
