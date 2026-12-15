import { getBlogPosts } from "@/blogs/utils";
import { getExplorations } from "@/explora/utils";
import { getStoriesPosts } from "@/stories/utils";

// Must match the host Google has indexed (Search Console reports
// https://sumitso.in/..., not www). Every canonical, sitemap entry and
// JSON-LD URL is built from this.
export const baseUrl = "https://sumitso.in";

// next.config.js uses `trailingSlash: true`, so every page lives at a URL
// ending in "/". Sitemap and canonical URLs must match exactly, otherwise
// Google sees a redirect for every sitemap entry.
export function absoluteUrl(pathname: string) {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return clean ? `${baseUrl}/${clean}/` : `${baseUrl}/`;
}

const today = new Date().toISOString().split("T")[0];

export default async function sitemap() {
  const blogs = getBlogPosts().map((post) => ({
    url: absoluteUrl(`blogs/${post.slug}`),
    lastModified:
      post.metadata.updatedAt || post.metadata.publishedAt || today,
  }));

  // Include each exploration's overview page as well as its chapters
  const explorations = getExplorations().flatMap((explora) => [
    {
      url: absoluteUrl(`explora/${explora.exploration}`),
      lastModified:
        explora.metadata.updatedAt || explora.metadata.publishedAt || today,
    },
    ...explora.chapters.map((chapter) => ({
      url: absoluteUrl(`explora/${explora.exploration}/${chapter.slug}`),
      lastModified:
        chapter.metadata.updatedAt ||
        chapter.metadata.publishedAt ||
        explora.metadata.publishedAt ||
        today,
    })),
  ]);

  const storiesPosts = getStoriesPosts().map((post) => ({
    url: absoluteUrl(`stories/${post.slug}`),
    lastModified: post.metadata.publishedAt || today,
  }));

  const routes = ["", "blogs", "explora", "stories", "hire-me-as-dev-rel"].map(
    (route) => ({
      url: absoluteUrl(route),
      lastModified: today,
    })
  );

  return [...routes, ...blogs, ...explorations, ...storiesPosts];
}
