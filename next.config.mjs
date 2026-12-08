import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const base = process.env.BASE_PATH || "";
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Pin the project root so a stray lockfile in a parent folder doesn't confuse the build.
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
  ...(base ? { basePath: base } : {}),
};
export default nextConfig;
