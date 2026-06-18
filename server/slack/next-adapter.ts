import { IncomingMessage, ServerResponse } from "node:http";
import { Socket } from "node:net";
import { Readable } from "node:stream";
import type { NextRequest } from "next/server";

function headersToRecord(headers: Headers): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = {};
  headers.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

/**
 * Bridge a Next.js Route Handler request to Bolt's Node HTTP requestListener.
 * No Express or other HTTP frameworks — native Node http only.
 */
export async function runNodeRequestListener(
  listener: (req: IncomingMessage, res: ServerResponse) => void,
  request: NextRequest,
  pathname: string
): Promise<globalThis.Response> {
  const url = new URL(request.url);
  const bodyBuffer =
    request.method !== "GET" && request.method !== "HEAD"
      ? Buffer.from(await request.arrayBuffer())
      : undefined;

  return new Promise((resolve, reject) => {
    const socket = new Socket();
    socket.on("error", () => {
      // Mock socket — ignore errors from an unconnected peer.
    });
    const incoming = new IncomingMessage(socket);
    incoming.method = request.method;
    incoming.url = pathname + url.search;
    incoming.headers = headersToRecord(request.headers);

    const outgoing = new ServerResponse(incoming);
    outgoing.assignSocket(socket);
    const chunks: Buffer[] = [];

    outgoing.on("error", reject);

    const originalWrite = outgoing.write.bind(outgoing);
    outgoing.write = ((chunk: unknown, ...args: unknown[]) => {
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      }
      return originalWrite(chunk as never, ...(args as never[]));
    }) as typeof outgoing.write;

    const originalEnd = outgoing.end.bind(outgoing);
    outgoing.end = ((chunk?: unknown, ...args: unknown[]) => {
      if (chunk !== undefined && chunk !== null) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      }

      outgoing.once("finish", () => {
        const body = Buffer.concat(chunks);
        const responseHeaders = new Headers();
        for (const [key, value] of Object.entries(outgoing.getHeaders())) {
          if (value === undefined) continue;
          if (Array.isArray(value)) {
            value.forEach((entry) => responseHeaders.append(key, String(entry)));
          } else {
            responseHeaders.set(key, String(value));
          }
        }

        resolve(
          new globalThis.Response(body.length > 0 ? body : null, {
            status: outgoing.statusCode || 200,
            headers: responseHeaders,
          })
        );
      });

      return originalEnd(chunk as never, ...(args as never[]));
    }) as typeof outgoing.end;

    const startListener = () => {
      try {
        listener(incoming, outgoing);
      } catch (error) {
        reject(error);
      }
    };

    if (bodyBuffer && bodyBuffer.length > 0) {
      const bodyStream = Readable.from(bodyBuffer);
      bodyStream.on("data", (chunk) => {
        incoming.push(chunk);
      });
      bodyStream.on("end", () => {
        incoming.push(null);
        startListener();
      });
      bodyStream.on("error", reject);
    } else {
      incoming.push(null);
      startListener();
    }
  });
}
