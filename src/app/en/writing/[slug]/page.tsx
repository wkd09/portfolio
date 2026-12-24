import { notFound } from "next/navigation";
import { WritingArticlePage } from "@/components/SitePages";
import { pageMetadata } from "@/lib/metadata";
import { listWriting } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listWriting("en").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = listWriting("en").find((entry) => entry.slug === slug);
  if (!post) notFound();
  return pageMetadata("en", "/writing/" + slug + "/", post.title, post.description);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <WritingArticlePage locale="en" slug={slug} />;
}
