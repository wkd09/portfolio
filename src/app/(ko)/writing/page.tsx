import { WritingPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ko", "/writing/", ui.ko.nav[3]);

export default function Page() {
  return <WritingPage locale="ko" />;
}
