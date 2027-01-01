"use client";

import { usePathname } from "next/navigation";
import { FaArrowLeftLong as ArrowBack, FaArrowRight as ArrowForward } from "react-icons/fa6";

import Button from "@/components/ui/button";
import Column from "@/components/ui/column";
import Typography from "@/components/ui/typography";
import { docsPages } from "@/config/docs";

export default function DocsPagination() {
  const pathname = usePathname();
  const allPages = docsPages.flatMap((category) => category.items);
  const currentPageIndex = allPages.findIndex((page) => page.href === pathname);
  const previousPage = allPages[currentPageIndex - 1];
  const nextPage = allPages[currentPageIndex + 1];

  return (
    <div className="mt-12 sm:mt-32 space-y-5 sm:space-y-0 flex flex-col items-center sm:items-stretch sm:flex-row">
      {previousPage && (
        <Column className="sm:mr-auto w-full sm:w-auto" items="start">
          <Typography className="ml-1.5" variant="lead">
            Previous
          </Typography>
          <Button
            href={previousPage.href}
            size="lg"
            className="flex w-full sm:w-auto text-base items-center
              bg-gray-300/20 dark:bg-gray-400/10 border border-neutral-300/80 dark:border-neutral-800 mr-auto"
            variant="outline">
            <ArrowBack className="w-4 h-4 mr-2" />
            {previousPage.label}
          </Button>
        </Column>
      )}
      {nextPage && (
        <Column className="sm:ml-auto w-full sm:w-auto" items="start">
          <Typography className="ml-1.5" variant="lead">
            Next
          </Typography>
          <Button
            href={nextPage.href}
            size="lg"
            className="flex w-full sm:w-auto text-base items-center
              bg-gray-300/20 dark:bg-gray-400/10 border border-neutral-300/80 dark:border-neutral-800"
            variant="outline">
            {nextPage.label}
            <ArrowForward className="w-4 h-4 ml-2" />
          </Button>
        </Column>
      )}
    </div>
  );
}
