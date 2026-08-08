/**
 * Automatically Generated Media Manifest with Exact Aspect Ratios
 * Scanned from "photos and video" (53 items)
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
