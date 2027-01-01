import "@/styles/globals.css";

import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import Providers from "./providers";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flicker UI",
  description: "A collection of production-ready React components made with Tailwind CSS and Framer Motion.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <main className={roboto.className}>
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
