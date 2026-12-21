import { registreer } from "../../../../../lib/dagtelling";
import { rekentools } from "../../../../../lib/rekenteller";

type Context = { params: Promise<{ tool: string; actie: string }> };

export async function POST(request: Request, { params }: Context) {
  const { tool, actie } = await params;
  const doel = ["partner", "contact"].includes(tool) ? "mailklik"
    : ["prijsmail", "indexmail"].includes(tool) ? "mailconcept" : "uitkomst";
  if (request.headers.get("sec-fetch-site") !== "same-origin" ||
      new URL(request.url).search ||
      !rekentools.some(naam => naam === tool) ||
      (actie !== "open" && actie !== doel)) {
    return new Response(null, { status: 400 });
  }
  if (request.body && !(await request.body.getReader().read()).done) {
    return new Response(null, { status: 400 });
  }
  const status = await registreer(tool, actie);
  if (status !== "opgeslagen") console.info("rekenteller", tool, actie, status);
  if (status === "fout") return new Response(null, { status: 503 });

  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
