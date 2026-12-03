import { readFileSync } from "node:fs";
import { join } from "node:path";

// The homepage's Markdown form, for agents that send Accept: text/markdown (see the rewrite in next.config.ts).
// shortcut: this is llms.txt, a site summary, not a page-by-page conversion; write per-page Markdown if agents need more.
export const dynamic = "force-static";

export function GET() {
  const body = readFileSync(join(process.cwd(), "public", "llms.txt"), "utf8");
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" },
  });
}
