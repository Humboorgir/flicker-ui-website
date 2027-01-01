export const documentationPages = {
  components: {
    accordion: () => import("./components/accordion.mdx"),
    badge: () => import("./components/badge.mdx"),
    button: () => import("./components/button.mdx"),
    column: () => import("./components/column.mdx"),
    container: () => import("./components/container.mdx"),
    drawer: () => import("./components/drawer.mdx"),
    dropdown: () => import("./components/dropdown.mdx"),
    input: () => import("./components/input.mdx"),
    modal: () => import("./components/modal.mdx"),
    row: () => import("./components/row.mdx"),
    select: () => import("./components/select.mdx"),
    skeleton: () => import("./components/skeleton.mdx"),
    tabs: () => import("./components/tabs.mdx"),
    tooltip: () => import("./components/tooltip.mdx"),
    typography: () => import("./components/typography.mdx"),
  },
  hooks: {
    useclickoutside: () => import("./hooks/useclickoutside.mdx"),
    useprevious: () => import("./hooks/useprevious.mdx"),
  },
} as const;
