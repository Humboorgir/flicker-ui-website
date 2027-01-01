"use client";

import { ThemeProvider } from "next-themes";

import NavigationProgress from "@/components/navigation-progress";

export default function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <NavigationProgress />
      {children}
    </ThemeProvider>
  );
}
