import { rekentools } from "../../../../../lib/rekenteller";

type Context = { params: Promise<{ tool: string; actie: string }> };

export async function POST(request: Request, { params }: Context) {
  const { tool, actie } = await params;
  if (request.headers.get("sec-fetch-site") !== "same-origin" ||
      new URL(request.url).search ||
      !rekentools.some(naam => naam === tool) ||
      (actie !== "open" && actie !== "uitkomst")) {
    return new Response(null, { status: 400 });
  }
  if (request.body && !(await request.body.getReader().read()).done) {
    return new Response(null, { status: 400 });
  }
  // Uitsluitend vaste codes naar de bestaande hostinglogs. Geen eigen bezoekers-ID.
  console.info("rekenteller", tool, actie);
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
