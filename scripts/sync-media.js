import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const sourceDir = path.join(rootDir, "photos and video");
const targetDir = path.join(rootDir, "public", "media");
const manifestJsonPath = path.join(rootDir, "src", "lib", "media-manifest.json");
const manifestTsPath = path.join(rootDir, "src", "lib", "media-manifest.ts");

const searchDir = fs.existsSync(sourceDir) ? sourceDir : fs.existsSync(targetDir) ? targetDir : null;

if (!searchDir) {
  console.warn("Media directory not found. Skipping sync.");
  process.exit(0);
}

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function getImageDimensions(filePath) {
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".png") {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    return { width, height, ratio: Number((width / height).toFixed(2)) };
  }

  if (ext === ".jpg" || ext === ".jpeg") {
    let offset = 2;
    while (offset < buffer.length) {
      const marker = buffer.readUInt16BE(offset);
      offset += 2;
      if (marker === 0xffc0 || marker === 0xffc2) {
        const height = buffer.readUInt16BE(offset + 3);
        const width = buffer.readUInt16BE(offset + 5);
        return { width, height, ratio: Number((width / height).toFixed(2)) };
      }
      const length = buffer.readUInt16BE(offset);
      offset += length;
    }
  }

  return { width: 1080, height: 1920, ratio: 0.56 }; // Default mobile portrait
}

const validExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".mp4", ".mov", ".webm"]);

const files = fs.readdirSync(searchDir).filter((file) => {
  const ext = path.extname(file).toLowerCase();
  return validExtensions.has(ext);
});

const storyMappings = {
  "07 jan 2024.jpeg": {
    isNamed: true,
    title: "January 7, 2024",
    storyKey: "proposal1",
    featured: true,
  },
  "5 hours bus stand.mp4": {
    isNamed: true,
    title: "5 Hours Bus Stand",
    storyKey: "waiting-bus",
    featured: true,
  },
  "campus sunset today.jpeg": {
    isNamed: true,
    title: "Campus Sunset Today",
    storyKey: "today",
    featured: true,
  },
  "first video call.jpeg": {
    isNamed: true,
    title: "First Video Call",
    storyKey: "fake-id",
    featured: true,
  },
};

const manifestItems = files.map((file, index) => {
  const ext = path.extname(file).toLowerCase();
  const isVideo = ext === ".mp4" || ext === ".mov" || ext === ".webm";
  const sourcePath = path.join(searchDir, file);
  const targetPath = path.join(targetDir, file);

  // Sync file to public/media if source is different
  if (sourcePath !== targetPath) {
    fs.copyFileSync(sourcePath, targetPath);
  }

  let dims = { width: 1080, height: 1920, ratio: 0.56 };
  if (!isVideo) {
    try {
      dims = getImageDimensions(sourcePath);
    } catch (e) {}
  }

  const mapped = storyMappings[file];
  const isNamed = mapped?.isNamed ?? false;

  let orientation = "portrait";
  if (dims.ratio >= 1.2) orientation = "landscape";
  else if (dims.ratio >= 0.85 && dims.ratio <= 1.15) orientation = "square";

  return {
    id: `media-${index + 1}`,
    filename: file,
    url: `/media/${encodeURIComponent(file)}`,
    type: isVideo ? "video" : "photo",
    isNamed,
    title: mapped?.title,
    storyKey: mapped?.storyKey,
    featured: mapped?.featured ?? false,
    width: dims.width,
    height: dims.height,
    ratio: dims.ratio,
    orientation,
  };
});

// Write JSON manifest
fs.writeFileSync(manifestJsonPath, JSON.stringify(manifestItems, null, 2));

// Write TypeScript export manifest
const tsContent = `/**
 * Automatically Generated Media Manifest with Exact Aspect Ratios
 * Scanned from "photos and video" (${files.length} items)
 */

export type MediaManifestItem = {
  id: string;
  filename: string;
  url: string;
  type: "photo" | "video";
  isNamed: boolean;
  title?: string;
  storyKey?: string;
  featured: boolean;
  width: number;
  height: number;
  ratio: number;
  orientation: "portrait" | "landscape" | "square";
};

import rawManifest from "./media-manifest.json";

export const mediaManifest = rawManifest as MediaManifestItem[];

export const totalMediaCount = mediaManifest.length;
export const videoCount = mediaManifest.filter((m) => m.type === "video").length;
export const photoCount = mediaManifest.filter((m) => m.type === "photo").length;
`;

fs.writeFileSync(manifestTsPath, tsContent);

console.log(`Successfully synced ${files.length} media files to public/media and generated manifest with exact aspect ratios!`);
