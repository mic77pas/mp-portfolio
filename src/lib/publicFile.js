import { statSync } from "node:fs";
import path from "node:path";

// Server-only: is there a (non-empty) file under public/ at this site path
// ("/work/parkusher/screen-1.png")? Lets pages leave out images that haven't
// been added yet instead of rendering broken ones.
export function publicFileExists(src) {
  if (!src || !src.startsWith("/")) return false;
  try {
    return statSync(path.join(process.cwd(), "public", ...src.split("/"))).size > 0;
  } catch {
    return false;
  }
}

// Missing images show a labelled frame while developing, and nothing at all
// on the built site.
export const showMissingMedia = process.env.NODE_ENV === "development";
