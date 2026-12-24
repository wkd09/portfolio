import { notFound } from "next/navigation";
import { findProject, ProjectPage } from "@/components/SitePages";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { projectOrder } from "@/lib/routes.mjs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const slug = findProject((await params).slug);
  if (!slug) notFound();
  const { name, desc } = site.ko.projects[slug];
  return pageMetadata("ko", "/projects/" + slug + "/", name, desc);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProjectPage locale="ko" slug={slug} />;
}
