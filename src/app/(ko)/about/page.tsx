import { AboutPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ko", "/about/", ui.ko.nav[0]);

export default function Page() {
  return <AboutPage locale="ko" />;
}
