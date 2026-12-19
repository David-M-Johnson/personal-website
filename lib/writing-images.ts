import fs from "node:fs/promises";
import path from "node:path";
import { writingSections } from "../content/writing-index";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const PUBLIC_WRITING_IMAGE_DIR = path.join(process.cwd(), "public", "images", "writing");

export type WritingImage = {
  src: string;
  alt: string;
};

const writingItems = [...writingSections.science, ...writingSections.narrative, ...writingSections.essays];

function hasSlug(
  entry: (typeof writingItems)[number]
): entry is (typeof writingItems)[number] & { writingSlug: string } {
  return typeof entry === "object" && entry !== null && "writingSlug" in entry && typeof entry.writingSlug === "string";
}

async function resolveImageSrc(imageKey: string): Promise<string | null> {
  for (const extension of IMAGE_EXTENSIONS) {
    const filePath = path.join(PUBLIC_WRITING_IMAGE_DIR, `${imageKey}${extension}`);
    try {
      await fs.access(filePath);
      return `/images/writing/${imageKey}${extension}`;
    } catch {
      continue;
    }
  }

  return null;
}

export async function getWritingImageForKey(imageKey: string, alt: string): Promise<WritingImage | null> {
  const src = await resolveImageSrc(imageKey);
  if (!src) {
    return null;
  }

  return {
    src,
    alt
  };
}

export async function getWritingImageForSlug(writingSlug: string): Promise<WritingImage | null> {
  const item = writingItems.find((entry) => hasSlug(entry) && entry.writingSlug === writingSlug);
  if (!item) {
    return null;
  }

  return getWritingImageForKey(item.imageKey, item.imageAlt ?? item.title);
}
