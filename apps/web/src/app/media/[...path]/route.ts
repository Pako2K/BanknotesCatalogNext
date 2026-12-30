import { NextRequest } from "next/server";
import { serveLocalMedia } from "@/lib/local-media";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  return serveLocalMedia(segments);
}
