import type { NextRequest } from "next/server";
import { handleSlackRoute } from "../../../../server/slack/handleSlackRoute";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return handleSlackRoute(request, "/api/slack/oauth_redirect");
}
