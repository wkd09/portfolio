import { HomePage } from "@/components/SitePages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <HomePage locale="en" />;
}
