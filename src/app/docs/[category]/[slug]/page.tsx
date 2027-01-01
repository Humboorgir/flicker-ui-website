import { readFileSync } from "node:fs";
import path from "node:path";
import frontMatter from "front-matter";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { documentationPages } from "@/content/docs";
import { docsPages } from "@/config/docs";

type PageParams = {
  category: string;
  slug: string;
};

function getDocumentationLoader(category: string, slug: string) {
  if (category === "components") {
    const pages = documentationPages.components;
    if (!Object.hasOwn(pages, slug)) return notFound();
    return pages[slug as keyof typeof pages];
  }

  if (category === "hooks") {
    const pages = documentationPages.hooks;
    if (!Object.hasOwn(pages, slug)) return notFound();
    return pages[slug as keyof typeof pages];
  }

  return notFound();
}

function getDocumentationMetadata(category: string, slug: string) {
  getDocumentationLoader(category, slug);
  const sourcePath = path.join(process.cwd(), "src/content/docs", category, `${slug}.mdx`);
  const { attributes } = frontMatter<{ title: string; description: string }>(
    readFileSync(sourcePath, "utf8")
  );

  return {
    title: `${attributes.title} ~ Flicker UI`,
    description: attributes.description,
  };
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return docsPages
    .flatMap((category) => category.items)
    .flatMap(({ href }) => {
      const [, section, slug] = href.split("/");
      if (
        (section !== "components" && section !== "hooks") ||
        slug === "overview" ||
        !slug
      ) {
        return [];
      }
      return [{ category: section, slug }];
    });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  return getDocumentationMetadata(category, slug);
}

export default async function DocumentationPage({ params }: { params: Promise<PageParams> }) {
  const { category, slug } = await params;
  const loadDocumentation = getDocumentationLoader(category, slug);
  const { default: Content } = await loadDocumentation();

  return <Content />;
}
