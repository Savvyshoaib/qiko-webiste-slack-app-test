import type { NextRequest } from "next/server";
import { getSlackReceiver } from "./getSlackApp";
import { handleHealth } from "./health";
import { runNodeRequestListener } from "./next-adapter";

export async function handleSlackRoute(
  request: NextRequest,
  pathname: string
): Promise<Response> {
  if (request.method === "GET" && pathname === "/api/slack/health") {
    return handleHealth();
  }

  let receiver;
  try {
    receiver = getSlackReceiver();
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Slack app is not configured";
    return new Response(message, { status: 503 });
  }

  if (!receiver) {
    return new Response("Slack HTTP receiver is not available (Socket Mode enabled?)", {
      status: 503,
    });
  }

  return runNodeRequestListener(receiver.requestListener, request, pathname);
}
