import DocsLayout from "@/layouts/docsLayout";

type DocsPageProps = {
  children: React.ReactNode;
  tableOfContent: { title: string; href: string }[];
  componentCode?: string | null;
  meta: {
    title: string;
    description: string;
    preview?: string;
    componentName?: string;
  };
};

export default function DocsPage({ children, ...props }: DocsPageProps) {
  return (
    <DocsLayout {...props} componentCode={props.componentCode ?? undefined}>
      {children}
    </DocsLayout>
  );
}
