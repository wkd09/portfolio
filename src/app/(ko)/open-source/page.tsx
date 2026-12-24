import { OpenSourcePage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ko", "/open-source/", ui.ko.nav[2]);

export default function Page() {
  return <OpenSourcePage locale="ko" />;
}
