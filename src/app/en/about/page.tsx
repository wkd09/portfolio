import { AboutPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/about/", ui.en.nav[0]);

export default function Page() {
  return <AboutPage locale="en" />;
}
