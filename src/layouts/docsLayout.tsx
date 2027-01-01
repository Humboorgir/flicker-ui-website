import Container from "@/components/ui/container";
import Navbar from "@/components/docs/navbar";
import Sidebar from "@/components/docs/sidebar";
import TableOfContent from "@/components/docs/tableOfContent";
import Footer from "@/components/ui/footer";

import Row from "@/components/ui/row";
import Typography from "@/components/ui/typography";
import PreviewBox from "@/components/docs/previewBox";

import { IoIosArrowForward as Arrow } from "react-icons/io";
import ComponentPropInfo from "@/components/docs/componentPropInfo/componentPropInfo";
import DocsPagination from "@/components/docs/docs-pagination";

type DocsLayoutProps = {
  children: React.ReactNode;
  tableOfContent?: { title: string; href: string }[];
  componentCode?: string;
  meta: {
    title: string;
    description: string;
    preview?: string;
    componentName?: string;
  };
};
const DocsLayout = ({ children, componentCode, tableOfContent, meta }: DocsLayoutProps) => {
  return (
    <>
      <div className="grid grid-rows-[auto,1fr,auto] min-h-screen bg-background">
        <Navbar />
        <Container className="flex w-full max-w-[90rem] px-0 md:px-0">
          <Sidebar />
          {/* Main page content  */}
          <div className="py-8 px-6 md:px-12 mr-auto min-h-screen w-full">
            <Row className="mb-4 text-sm">
              <span className="flex items-center text-foreground-muted mr-2">
                Docs <Arrow className="h-3.5 w-3.5 ml-2" />
              </span>
              <span className="font-medium text-foreground">{meta.title}</span>
            </Row>
            <Typography className="mb-4 md:text-4xl" variant="h2">
              {meta.title}
            </Typography>
            <Typography variant="lead">{meta.description}</Typography>

            {meta.preview ? <PreviewBox className="mt-4 mb-16" component={meta.preview} /> : <br />}
            {meta.componentName && <ComponentPropInfo componentCode={componentCode} />}
            {children}

            <DocsPagination />
          </div>

          <TableOfContent tableOfContent={tableOfContent} />
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default DocsLayout;
