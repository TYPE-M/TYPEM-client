import { loadResult } from "@/features/results/load-result";
import { createResultImage } from "@/features/results/result-image";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/results/[resultId]/image">,
) {
  const { resultId } = await params;
  const data = await loadResult(resultId);
  if (data === "failed") return new Response(null, { status: 502 });
  if (!data) return new Response(null, { status: 404 });
  return createResultImage(data);
}
