import { docsPages } from "@/config/docs";

const allDocsPages = docsPages.map((category) => category.items).flat();
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

function generateSiteMap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>${SITE_URL}</loc>
     </url>
     ${allDocsPages
       .map(({ label, href }) => {
         return `
       <url>
           <loc>${SITE_URL}${href}</loc>
       </url>
     `;
       })
       .join("")}
   </urlset>
 `;
}

export const dynamic = "force-static";

export function GET() {
  return new Response(generateSiteMap(), {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
