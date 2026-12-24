import { HomePage } from "@/components/SitePages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ko", "/");

export default function Page() {
  return <HomePage locale="ko" />;
}
