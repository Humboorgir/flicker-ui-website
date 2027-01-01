import { readFileSync } from "fs";
import path from "path";

const PREVIEW_COMPONENTS_PATH = path.resolve("./src/components/preview");

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ component: string }> }
) {
  const { component } = await params;

  if (!component) return Response.json({ error: "Bad request" }, { status: 400 });

  const componentName = component.split("-")[0];
  const componentType = component.split("-").slice(1).join("-");

  const componentCode = readFileSync(
    path.join(PREVIEW_COMPONENTS_PATH, componentName, `${componentType}.tsx`),
    { encoding: "utf-8" }
  );

  return Response.json({ componentCode });
}
