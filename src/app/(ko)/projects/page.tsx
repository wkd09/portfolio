import { ProjectsPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ko", "/projects/", ui.ko.nav[1]);

export default function Page() {
  return <ProjectsPage locale="ko" />;
}
