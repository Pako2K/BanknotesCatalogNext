import fs from "node:fs/promises";
import path from "node:path";

const MIME_TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
};

export async function serveLocalMedia(segments: string[]): Promise<Response> {
  const mediaRoot = path.resolve(
    process.cwd(),
    process.env.LOCAL_MEDIA_ROOT || "media"
  );
  const filePath = path.resolve(mediaRoot, ...segments);

  if (!filePath.startsWith(mediaRoot + path.sep)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Not Found", { status: 404 });
  }
}
