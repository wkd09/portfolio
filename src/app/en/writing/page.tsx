import { WritingPage } from "@/components/SitePages";
import { ui } from "@/data/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/writing/", ui.en.nav[3]);

export default function Page() {
  return <WritingPage locale="en" />;
}
