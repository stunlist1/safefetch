// Minimal zero-dependency Node 20+ example calling SafeFetch REST & MCP
const BASE = "https://safefetch.stunlist.com";

async function safeReadUrl(url, apiKey) {
  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
  const res = await fetch(`${BASE}/api/scan`, {
    method: "POST",
    headers,
    body: JSON.stringify({ url }),
  });
  if (res.status === 402) {
    const info = await res.json();
    throw new Error(`Payment required ($0.005 USDC x402 to ${info.x402.payTo} or buy key at ${info.stripe_packs.starter_1usd.url})`);
  }
  return res.json();
}

const report = await safeReadUrl("https://example.com", process.env.SAFEFETCH_API_KEY);
console.log({ verdict: report.verdict, score: report.safety_score, title: report.title, report_url: report.report_url });
