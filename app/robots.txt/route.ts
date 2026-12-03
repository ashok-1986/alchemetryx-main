// Served as plain text because MetadataRoute.Robots cannot emit a Content-Signal line.
// AI agents are allowed by name per 06_seo_aeo_strategy.md Section 5.
const AGENTS = ["*", "GPTBot", "ClaudeBot", "PerplexityBot", "OAI-SearchBot", "Applebot"];
const SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=no";

export const dynamic = "force-static";

export function GET() {
  const groups = AGENTS.map((ua) => `User-Agent: ${ua}\n${SIGNAL}\nAllow: /`);
  const body = [...groups, "Sitemap: https://alchemetryx.com/sitemap.xml"].join("\n\n") + "\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
