import fs from "node:fs/promises";
import path from "node:path";

const MIME_TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

function isInsideRoot(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return (
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

export async function serveLocalMedia(segments: string[]): Promise<Response> {
  const mediaRoot = path.resolve(/* turbopackIgnore: true */
    process.cwd(),
    process.env.LOCAL_MEDIA_ROOT || "media"
  );
  const filePath = path.resolve(/* turbopackIgnore: true */ mediaRoot, ...segments);

  if (!filePath.startsWith(mediaRoot + path.sep)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const [realMediaRoot, realFilePath] = await Promise.all([
      fs.realpath(mediaRoot),
      fs.realpath(filePath),
    ]);

    if (!isInsideRoot(realMediaRoot, realFilePath)) {
      return new Response("Forbidden", { status: 403 });
    }

    const fileBuffer = await fs.readFile(realFilePath);
    const ext = path.extname(realFilePath).toLowerCase();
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
