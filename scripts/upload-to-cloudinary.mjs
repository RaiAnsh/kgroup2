// One-time (re-runnable) migration: uploads everything in /public that the
// site actually references to Cloudinary, using the same relative path as
// the Cloudinary public_id. That's what lets src/lib/cloudinaryLoader.ts and
// src/lib/media.ts build correct delivery URLs without any per-file mapping.
//
// Usage: npm run cloudinary:upload
// (reads NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY,
// CLOUDINARY_API_SECRET from .env.local via node's --env-file flag)

import { v2 as cloudinary } from "cloudinary";
import { readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const { cloud_name, api_key, api_secret } = cloudinary.config();
if (!cloud_name || !api_key || !api_secret) {
  console.error(
    "Missing Cloudinary credentials.\n" +
      "Fill in .env.local (NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) and re-run.",
  );
  process.exit(1);
}

// Folders under /public to upload wholesale. "auto" lets Cloudinary/us infer
// image vs video per-file (used for the videos/ folder, which mixes .mp4
// clips with .jpg poster frames).
const folders = [
  { dir: "portfolio", type: "image" },
  { dir: "videos", type: "auto" },
];

// Individual files in the /public root that the site references directly.
const rootFiles = [
  { file: "award-canadian-choice-2027.png", type: "image" },
  { file: "award-canadian-choice-nominee-2027.png", type: "image" },
  { file: "hero-bathroom.mp4", type: "video" },
  { file: "hero-poster.jpg", type: "image" },
  { file: "logo-mark-transparent.png", type: "image" },
  { file: "logo-mark-white.png", type: "image" },
  { file: "logo-transparent.png", type: "image" },
  { file: "logo-white.png", type: "image" },
];

function resourceTypeFor(fileName, declaredType) {
  if (declaredType !== "auto") return declaredType;
  return path.extname(fileName).toLowerCase() === ".mp4" ? "video" : "image";
}

async function uploadFile(absPath, publicId, resourceType) {
  process.stdout.write(`Uploading ${publicId} (${resourceType})... `);
  const result = await cloudinary.uploader.upload(absPath, {
    public_id: publicId,
    resource_type: resourceType,
    overwrite: true,
    invalidate: true,
  });
  console.log(result.secure_url);
  return result;
}

async function run() {
  const uploaded = [];

  // Folders and individual root files are only uploaded if still present —
  // once you've deleted a batch from /public after confirming Cloudinary has
  // it, re-running this script (e.g. after adding one new photo) should skip
  // what's missing rather than crash.
  for (const { dir, type } of folders) {
    const dirPath = path.join(publicDir, dir);
    if (!existsSync(dirPath)) {
      console.log(`Skipping public/${dir} — folder not present.`);
      continue;
    }
    const files = readdirSync(dirPath).filter((f) => statSync(path.join(dirPath, f)).isFile());

    for (const file of files) {
      const ext = path.extname(file);
      const base = file.slice(0, -ext.length);
      const resourceType = resourceTypeFor(file, type);
      const publicId = `${dir}/${base}`;
      const result = await uploadFile(path.join(dirPath, file), publicId, resourceType);
      uploaded.push({ file: `${dir}/${file}`, url: result.secure_url });
    }
  }

  for (const { file, type } of rootFiles) {
    const absPath = path.join(publicDir, file);
    if (!existsSync(absPath)) {
      console.log(`Skipping ${file} — not present.`);
      continue;
    }
    const ext = path.extname(file);
    const base = file.slice(0, -ext.length);
    const result = await uploadFile(absPath, base, type);
    uploaded.push({ file, url: result.secure_url });
  }

  console.log(`\nDone — uploaded ${uploaded.length} files to Cloudinary (cloud: ${cloud_name}).`);
  console.log(
    "Nothing else to change in code: cloudinaryLoader.ts and media.ts already build these\n" +
      "same URLs automatically now that NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is set. Once you've\n" +
      "confirmed the site looks right, the files under public/portfolio and public/videos (and\n" +
      "the root logo/hero files above) are safe to delete to keep the repo small.",
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
