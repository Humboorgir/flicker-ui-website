import type { Metadata } from "next";

import Content from "@/content/docs/installation.mdx";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Installation ~ Flicker UI",
  description: "How to install and use FlickerUI in your project",
};

export default function InstallationPage() {
  return <Content />;
}
