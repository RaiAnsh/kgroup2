"use client";

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/**
 * Custom next/image loader (wired via next.config.ts). Routes every <Image>
 * through Cloudinary's own resizing/format/quality transforms instead of
 * Vercel's built-in optimizer, using the same relative path as the file's
 * Cloudinary public_id (see scripts/upload-to-cloudinary.mjs).
 *
 * Falls back to serving straight from /public when Cloudinary isn't
 * configured yet, so local dev keeps working before the env var is set.
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!CLOUD_NAME) return src;

  const path = src.startsWith("/") ? src.slice(1) : src;
  const params = ["f_auto", "c_limit", `w_${width}`, `q_${quality ?? "auto"}`];
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${params.join(",")}/${path}`;
}
