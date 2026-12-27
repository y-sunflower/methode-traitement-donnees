import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessonPath, modules } from "@/lib/course";

type Props = { params: Promise<{ module: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => modules.map(({ id }) => ({ module: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module } = await params;
  return { title: modules.find(({ id }) => id === module)?.title };
}

export default async function ChapterPage({ params }: Props) {
  const { module: id } = await params;
  const module = modules.find((entry) => entry.id === id);
  if (!module) notFound();
  return <>
    <header className="page-heading"><h1>{module.title}</h1></header>
    <nav aria-label="Leçons du chapitre">
      <ol className="chapter-list">
        {module.sections.map((section) => <li key={section.id}>
          <Link href={lessonPath(id, section.id)}>{section.title}<ArrowRight size={17} aria-hidden="true" /></Link>
        </li>)}
      </ol>
    </nav>
  </>;
}
