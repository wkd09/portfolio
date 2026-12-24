import { OpenSourcePage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/open-source/", ui.en.nav[2]);

export default function Page() {
  return <OpenSourcePage locale="en" />;
}
