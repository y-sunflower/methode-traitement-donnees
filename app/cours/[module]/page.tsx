import { ArrowLeft, ArrowRight, ChevronDown, Clock3, Info, Lightbulb } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BarComparison } from "@/components/course-visuals";
import { DatasetCard } from "@/components/dataset-card";
import { Breadcrumb } from "@/components/navigation";
import { RSandbox } from "@/components/r-sandbox";
import { lessons } from "@/content";
import { modules } from "@/lib/course";
import { contactComparison } from "@/lib/course-stats";

type Props = { params: Promise<{ module: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => modules.map(({ id }) => ({ module: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module: id } = await params;
  return { title: modules.find((module) => module.id === id)?.fullTitle };
}

function Prose({ children }: { children: string }) {
  return <div className="prose"><Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown></div>;
}

export default async function LessonPage({ params }: Props) {
  const { module: id } = await params;
  const index = modules.findIndex((entry) => entry.id === id);
  const module = modules[index];
  if (!module) notFound();
  const previous = modules[index - 1];
  const next = modules[index + 1];
  const comparison = id === "bonnes-pratiques" ? await contactComparison() : [];
  return <>
    <Breadcrumb label={module.title} />
    <header className="interior-header lesson-header">
      <div className="lesson-meta"><span className={`lesson-tag tone-${module.tone}`}>Chapitre {module.number}</span><span><Clock3 size={15} /> {module.duration}</span></div>
      <h1>{module.fullTitle}</h1>
      <p>{module.description}</p>
    </header>
    <nav className="lesson-index" aria-label="Dans ce chapitre">
      <h2>Dans ce chapitre</h2>
      <ol>{module.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}><span>{section.title}</span><span>{section.duration}</span></a></li>)}</ol>
    </nav>
    {module.sections.map((section) => {
      const lesson = lessons[module.id][section.id];
      return <section className="lesson-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
        <div className="lesson-section-title"><h2 id={`${section.id}-title`}>{section.title}</h2><span><Clock3 size={15} /> {section.duration}</span></div>
        <p className="lesson-intro">{lesson.intro}</p>
        {lesson.blocks.map((block, i) => {
          const key = `${module.id}-${section.id}-${i}`;
          if (block.kind === "text") return <Prose key={key}>{block.body}</Prose>;
          if (block.kind === "data") return <DatasetCard key={key} id={block.id} compact />;
          if (block.kind === "comparison") return <BarComparison key={key} values={comparison} />;
          if (block.kind === "note") return <aside key={key} className="lesson-note"><Info size={19} /><div><h3>{block.title}</h3><Prose>{block.body}</Prose></div></aside>;
          if (block.kind === "question") return <details key={key} className="question"><summary><span>{block.question}</span><ChevronDown size={17} /></summary><Prose>{block.answer}</Prose></details>;
          const { exercise } = block;
          return <div className="exercise" key={key}>
            <h3>{exercise.title}</h3>
            {exercise.prompt && <p>{exercise.prompt}</p>}
            {exercise.hint && <details className="exercise-hint"><summary><Lightbulb size={15} /> Un indice <ChevronDown size={14} /></summary><Prose>{exercise.hint}</Prose></details>}
            <RSandbox id={key} code={exercise.code} solution={exercise.solution} />
            {exercise.interpretation && <details className="question interpretation"><summary><span>Interpréter le résultat</span><ChevronDown size={17} /></summary><Prose>{exercise.interpretation}</Prose></details>}
          </div>;
        })}
      </section>;
    })}
    <nav className="chapter-navigation" aria-label="Changer de chapitre">
      <Link className="button" href={previous ? `/cours/${previous.id}/` : "/"}><ArrowLeft size={17} /> {previous?.title ?? "Vue d’ensemble"}</Link>
      <Link className="button button-primary" href={next ? `/cours/${next.id}/` : "/atelier/"}>{next?.title ?? "Ouvrir l’atelier R"} <ArrowRight size={17} /></Link>
    </nav>
  </>;
}
