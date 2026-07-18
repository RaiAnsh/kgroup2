const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/**
 * Native <video> tags (src and poster) aren't touched by next/image's loader,
 * so they need their own Cloudinary URL builder. Same fallback-to-/public
 * behavior as cloudinaryLoader.ts when Cloudinary isn't configured yet.
 */
export function videoUrl(path: string): string {
  if (!CLOUD_NAME) return path;
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/f_auto,q_auto/${clean}`;
}

export function posterUrl(path: string): string {
  if (!CLOUD_NAME) return path;
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/${clean}`;
}
