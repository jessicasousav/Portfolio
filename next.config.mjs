// Static export so it can be hosted on GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Action (/<repo-name>).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};
