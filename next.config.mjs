import nextMDX from "@next/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";

import frontMatter from "front-matter";
import { createLoader } from "simple-functional-loader";

import { readFileSync } from "fs";
import * as path from "path";
import * as url from "url";
const __dirname = url.fileURLToPath(new URL(".", import.meta.url));
const DOCS_DIRECTORY = path.join(__dirname, "src/content/docs");
const COMPONENT_DIRECTORY = path.join(__dirname, "src/components/ui");

/** @type {import('rehype-pretty-code').Options} */
const options = {
  keepBackground: false,
};
const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [[rehypePrettyCode, options], rehypeSlug],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  reactStrictMode: true,
  webpack(config, options) {
    function mdxLoader() {
      return [
        createLoader(function (source) {
          let { attributes: meta, body } = frontMatter(source);

          const headings = getHeadings(source);
          function getHeadings(source) {
            const headingLines = source.split("\n").filter((line) => {
              return line.match(/^##*\s/);
            });
            return headingLines.map((raw) => {
              const text = raw.replace(/^##*\s/, "");
              return text;
            });
          }

          // didnt know what to call it lol
          const slugize = (txt) => txt.replace(" ", "-").toLowerCase();

          const tableOfContent = headings.map((heading) => {
            return { title: heading, href: `#${slugize(heading)}` };
          });
          const titleHeading = {
            title: meta.title,
            href: `#${slugize(meta.title)}`,
          };
          tableOfContent.unshift(titleHeading);

          const { componentName } = meta;

          let componentCode = null;
          if (componentName) {
            componentCode = readFileSync(
              path.join(COMPONENT_DIRECTORY, componentName, `${componentName}.tsx`),
              { encoding: "utf-8" }
            );
            componentCode = JSON.stringify(componentCode);
          }

          const trimmedBody = body.trimStart();
          const imports = trimmedBody.match(/^(?:import[^\n]*\n)+/);
          const importsSource = imports ? imports[0] : "";
          const markdownBody = imports ? trimmedBody.slice(imports[0].length) : trimmedBody;

          const docsPage = `<DocsPage
            componentCode={${componentCode}}
            tableOfContent={${JSON.stringify(tableOfContent)}}
            meta={${JSON.stringify(meta)}}
          >

          ${markdownBody}

          </DocsPage>`;

          const importsBlock = `${importsSource}${importsSource ? "\n" : ""}import DocsPage from "@/components/docs/docs-page";`;
          return `${importsBlock}\n\n${docsPage}`;
        }),
      ];
    }

    config.module.rules.push({
      test: /\.mdx$/,
      include: [DOCS_DIRECTORY],
      use: mdxLoader(),
    });

    return config;
  },
};

export default withMDX(nextConfig);
