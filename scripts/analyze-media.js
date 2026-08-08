import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const mediaDir = path.join(rootDir, "photos and video");

// Read PNG/JPEG header dimensions directly in Node without external dependencies
function getImageDimensions(filePath) {
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".png") {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    return { width, height, ratio: width / height };
  }

  if (ext === ".jpg" || ext === ".jpeg") {
    let offset = 2;
    while (offset < buffer.length) {
      const marker = buffer.readUInt16BE(offset);
      offset += 2;
      if (marker === 0xffc0 || marker === 0xffc2) {
        const height = buffer.readUInt16BE(offset + 3);
        const width = buffer.readUInt16BE(offset + 5);
        return { width, height, ratio: width / height };
      }
      const length = buffer.readUInt16BE(offset);
      offset += length;
    }
  }

  return { width: 1080, height: 1920, ratio: 1080 / 1920 }; // Default mobile portrait
}

const files = fs.readdirSync(mediaDir).filter((f) => !f.startsWith("."));

const analysis = files.map((file) => {
  const ext = path.extname(file).toLowerCase();
  const isVideo = ext === ".mp4" || ext === ".mov" || ext === ".webm";
  const filePath = path.join(mediaDir, file);

  let dims = { width: 1080, height: 1920, ratio: 0.5625 };
  if (!isVideo) {
    try {
      dims = getImageDimensions(filePath);
    } catch (e) {
      // fallback
    }
  }

  let orientation = "portrait";
  if (dims.ratio >= 1.2) orientation = "landscape";
  else if (dims.ratio >= 0.9 && dims.ratio <= 1.1) orientation = "square";
  else orientation = "portrait";

  return {
    filename: file,
    type: isVideo ? "video" : "photo",
    width: dims.width,
    height: dims.height,
    ratio: Number(dims.ratio.toFixed(2)),
    orientation,
  };
});

console.log("Media Analysis Summary:");
console.log(JSON.stringify(analysis, null, 2));
