import { CVPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/cv/", ui.en.nav[4]);

export default function Page() {
  return <CVPage locale="en" />;
}
