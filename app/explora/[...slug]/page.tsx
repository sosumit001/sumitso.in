import React from "react";
import { getExplorations } from "../utils";
import { canela_regu, canela, canela_th } from "@/lib/fonts";
import Header from "@/components/header";
import { CustomMDX } from "@/components/mdx";
import Sidebar from "@/components/explora-sidebar";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { absoluteUrl, baseUrl } from "@/sitemap";

// Frontmatter images like /images/javascript-frameworks.png do not exist in
// /public, which produced a broken og:image. Only use files that exist.
function resolveImage(image?: string) {
  if (!image) return null;
  const rel = image.replace(/^\/?(public\/)?/, "");
  return fs.existsSync(path.join(process.cwd(), "public", rel))
    ? `${baseUrl}/${rel}`
    : null;
}

// Generate static params for all exploration routes
export async function generateStaticParams() {
  const explorations = getExplorations();
  const params: { slug: string[] }[] = [];

  explorations.forEach((exploration) => {
    // Add overview page
    params.push({ slug: [exploration.exploration] });

    // Add all chapter pages
    exploration.chapters.forEach((chapter) => {
      params.push({ slug: [exploration.exploration, chapter.slug] });
    });
  });

  return params;
}

// Dynamically generate metadata for SEO
export function generateMetadata({ params }: { params: { slug: string[] } }) {
  const explorations = getExplorations();
  const exploration = explorations.find(
    (ex) => ex.exploration === params.slug[0]
  );

  if (!exploration) {
    notFound(); // Handle 404 if exploration is not found
    return {};
  }

  const isOverview = params.slug.length === 1;
  const chapterSlug = params.slug[1];
  const chapter = exploration.chapters.find((ch) => ch.slug === chapterSlug);

  const title = isOverview
    ? exploration.metadata.title || "Overview"
    : chapter?.metadata.title || `Chapter ${chapter?.slug}`;
  const description = isOverview
    ? exploration.metadata.summary || "Overview summary"
    : chapter?.metadata.summary || "Chapter description";

  const url = absoluteUrl(`explora/${params.slug.join("/")}`);
  const ogImage =
    resolveImage(chapter?.metadata.image) ||
    resolveImage(exploration.metadata.image) ||
    `${baseUrl}/opengraph-image`;
  const publishedTime =
    chapter?.metadata.publishedAt || exploration.metadata.publishedAt;
  const modifiedTime =
    chapter?.metadata.updatedAt ||
    exploration.metadata.updatedAt ||
    publishedTime;

  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: "Sumit Mor", url: absoluteUrl("") }],
    openGraph: {
      title,
      description,
      type: "article",
      locale: "en_US",
      siteName: "Sumit Mor",
      url,
      publishedTime,
      modifiedTime,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function StructuredData({
  exploration,
  chapter,
  slug,
}: {
  exploration: ReturnType<typeof getExplorations>[number];
  chapter?: ReturnType<typeof getExplorations>[number]["chapters"][number];
  slug: string[];
}) {
  const seriesUrl = absoluteUrl(`explora/${exploration.exploration}`);
  const url = absoluteUrl(`explora/${slug.join("/")}`);
  const meta = chapter ? chapter.metadata : exploration.metadata;
  const published = meta.publishedAt || exploration.metadata.publishedAt;

  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: meta.title,
    description: meta.summary,
    url,
    mainEntityOfPage: url,
    image: `${baseUrl}/opengraph-image`,
    author: { "@type": "Person", name: "Sumit Mor", url: absoluteUrl("") },
    isPartOf: chapter
      ? {
          "@type": "CreativeWorkSeries",
          name: exploration.metadata.title,
          url: seriesUrl,
        }
      : undefined,
  };
  if (published) {
    article.datePublished = published;
    article.dateModified = meta.updatedAt || published;
  }

  const crumbs = [
    { name: "Explora", item: absoluteUrl("explora") },
    { name: exploration.metadata.title, item: seriesUrl },
    ...(chapter ? [{ name: chapter.metadata.title, item: url }] : []),
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify([article, breadcrumb]) }}
    />
  );
}

// Page component for individual exploration or chapter
export default function Page({ params }: { params: { slug: string[] } }) {
  const { slug } = params; // 'slug' is an array
  const explorations = getExplorations();
  const exploration = explorations.find((ex) => ex.exploration === slug[0]);

  if (!exploration) {
    return <div>Exploration not found</div>;
  }

  const isOverview = slug.length === 1;
  const chapterSlug = slug[1];
  const chapter = exploration.chapters.find((ch) => ch.slug === chapterSlug);

  const currentChapterIndex = exploration.chapters.findIndex(
    (ch) => ch.slug === chapterSlug
  );
  const prevChapter = isOverview
    ? null
    : currentChapterIndex > 0
    ? exploration.chapters[currentChapterIndex - 1]
    : null;
  const nextChapter = isOverview
    ? exploration.chapters.length > 0
      ? exploration.chapters[0]
      : null
    : currentChapterIndex < exploration.chapters.length - 1
    ? exploration.chapters[currentChapterIndex + 1]
    : null;

  return (
    <div className="flex flex-col">
      <Header />
      {/* The chapter list and the text stay together, centred as a pair on wide screens. */}
      <div className="flex relative w-full max-w-6xl mx-auto">
        <Sidebar exploration={exploration} chapterSlug={chapterSlug} />
        <main className="sm:p-2 w-[100%] sm:w-[80%] h-full text-left">
          <div className="flex flex-col min-h-full">
            <div className="flex-grow px-6 sm:px-8 lg:pl-12 py-6 w-full max-w-3xl">
              {(isOverview || chapter) && (
                <StructuredData
                  exploration={exploration}
                  chapter={chapter}
                  slug={slug}
                />
              )}
              {/* Which series, and where in it: a reader landing from search knows at once. */}
              <p className={`${canela_th.className} text-tealBright text-lg mb-3 mt-0`}>
                {isOverview ? (
                  `A series in ${exploration.chapters.length} chapter${exploration.chapters.length === 1 ? "" : "s"}`
                ) : (
                  <>
                    {chapter ? `Chapter ${currentChapterIndex + 1} of ${exploration.chapters.length} in ` : null}
                    <Link href={`/explora/${exploration.exploration}`} className="hover:underline">
                      {exploration.metadata.title}
                    </Link>
                  </>
                )}
              </p>
              {isOverview ? (
                <>
                  <h1
                    className={`${canela.className} text-4xl sm:text-5xl mt-0 mb-10 text-grey leading-[1.1]`}
                  >
                    {exploration.metadata.title || "Overview Title"}
                  </h1>
                  <article
                    className={`${canela_th.className} prose prose-lg prose-img:rounded-lg prose-headings:font-semibold prose-a:text-tealBright hover:prose-a:underline`}
                  >
                    <CustomMDX source={exploration.overviewContent} />
                  </article>
                </>
              ) : chapter ? (
                <>
                  <h1
                    className={`${canela.className} text-4xl sm:text-5xl mt-0 mb-10 text-grey leading-[1.1]`}
                  >
                    {chapter.metadata.title || `Chapter ${chapter.slug}`}
                  </h1>
                  <article className="prose prose-lg prose-img:rounded-lg prose-headings:font-semibold prose-a:text-tealBright hover:prose-a:underline">
                    <CustomMDX source={chapter.content} />
                  </article>
                </>
              ) : (
                <div>Chapter not found</div>
              )}
              {/* Previous and next, each naming where it goes. */}
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 mb-8" aria-label="Chapters">
                {isOverview ? (
                  <span />
                ) : (
                  <Link
                    href={
                      currentChapterIndex <= 0
                        ? `/explora/${exploration.exploration}`
                        : `/explora/${exploration.exploration}/${prevChapter!.slug}`
                    }
                    className="group block rounded-lg border border-titledCream p-5 hover:bg-white transition-colors no-underline"
                  >
                    <span className={`${canela_th.className} block text-sm text-gray-500`}>Previous</span>
                    <span className={`${canela_regu.className} block text-lg text-grey group-hover:text-tealBright`}>
                      {currentChapterIndex <= 0 ? "Overview" : prevChapter!.metadata.title}
                    </span>
                  </Link>
                )}
                {nextChapter ? (
                  <Link
                    href={`/explora/${exploration.exploration}/${nextChapter.slug}`}
                    className="group block rounded-lg border border-titledCream p-5 text-right hover:bg-white transition-colors no-underline"
                  >
                    <span className={`${canela_th.className} block text-sm text-gray-500`}>
                      {isOverview ? "Start reading" : "Next"}
                    </span>
                    <span className={`${canela_regu.className} block text-lg text-grey group-hover:text-tealBright`}>
                      {nextChapter.metadata.title}
                    </span>
                  </Link>
                ) : null}
              </nav>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
