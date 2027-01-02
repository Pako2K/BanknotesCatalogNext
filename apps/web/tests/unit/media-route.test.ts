import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { serveLocalMedia } from "../../src/lib/local-media.ts";

describe("serveLocalMedia", () => {
  let tempDir: string;
  let outsideDir: string;

  before(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "media-test-"));
    outsideDir = await fs.mkdtemp(path.join(os.tmpdir(), "media-outside-test-"));
    await fs.mkdir(path.join(tempDir, "flags"), { recursive: true });
    await fs.writeFile(
      path.join(tempDir, "flags", "deu-1949.svg"),
      '<svg xmlns="http://w3.org"></svg>'
    );
    await fs.writeFile(path.join(tempDir, "flags", "deu-1949.jpeg"), "jpeg");
    await fs.writeFile(path.join(outsideDir, "secret.svg"), "<secret>");
    await fs.symlink(
      outsideDir,
      path.join(tempDir, "flags", "outside"),
      process.platform === "win32" ? "junction" : "dir"
    );
    process.env.LOCAL_MEDIA_ROOT = tempDir;
  });

  after(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
    await fs.rm(outsideDir, { recursive: true, force: true });
  });

  it("returns 200 and image/svg+xml for an existing flag", async () => {
    const res = await serveLocalMedia(["flags", "deu-1949.svg"]);

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Content-Type"), "image/svg+xml");
    assert.match(await res.text(), /<svg/);
  });

  it("returns 404 when the file does not exist", async () => {
    const res = await serveLocalMedia(["flags", "missing.svg"]);

    assert.equal(res.status, 404);
  });

  it("returns image/jpeg for JPEG files", async () => {
    const res = await serveLocalMedia(["flags", "deu-1949.jpeg"]);

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Content-Type"), "image/jpeg");
  });

  it("returns 403 on directory traversal attempts", async () => {
    const res = await serveLocalMedia(["..", "..", ".env"]);

    assert.equal(res.status, 403);
  });

  it("returns 403 when a media path resolves outside the media root", async () => {
    const res = await serveLocalMedia(["flags", "outside", "secret.svg"]);

    assert.equal(res.status, 403);
  });
});
