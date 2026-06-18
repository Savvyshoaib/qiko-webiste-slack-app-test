import { handleHealth } from "../../../../server/slack/health";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return handleHealth();
}
