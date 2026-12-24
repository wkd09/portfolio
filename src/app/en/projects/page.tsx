import { ProjectsPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/projects/", ui.en.nav[1]);

export default function Page() {
  return <ProjectsPage locale="en" />;
}
