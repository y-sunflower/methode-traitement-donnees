import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { DatasetCard } from "@/components/dataset-card";
import { RSandbox } from "@/components/r-sandbox";
import { lessons } from "@/content";
import {
  asset,
  chapterPath,
  lessonOrder,
  lessonPath,
  modules,
} from "@/lib/course";

type Props = { params: Promise<{ module: string; lesson: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  lessonOrder.map(({ id, module }) => ({ module, lesson: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module, lesson } = await params;
  return {
    title: lessonOrder.find(
      (entry) => entry.module === module && entry.id === lesson,
    )?.title,
  };
}

function Prose({ children }: { children: string }) {
  return (
    <div className="prose">
      <Markdown remarkPlugins={[remarkGfm]}>{children}</Markdown>
    </div>
  );
}

function Reveal({ label, children }: { label: string; children: string }) {
  return (
    <details className="question">
      <summary>
        <span>{label}</span>
        <ChevronDown size={17} aria-hidden="true" />
      </summary>
      <Prose>{children}</Prose>
    </details>
  );
}

export default async function LessonPage({ params }: Props) {
  const { module: id, lesson: lessonId } = await params;
  const module = modules.find((entry) => entry.id === id);
  if (!module) notFound();
  const current = lessonOrder.findIndex(
    (entry) => entry.module === id && entry.id === lessonId,
  );
  const lesson = lessons[module.id][lessonId];
  if (current === -1 || !lesson) notFound();
  const previous = lessonOrder[current - 1];
  const next = lessonOrder[current + 1];
  return (
    <>
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <Link href="/">Cours</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link href={chapterPath(id)}>{module.title}</Link>
      </nav>
      <header className="page-heading">
        <h1>{lessonOrder[current].title}</h1>
      </header>
      <article className="lesson-content">
        {lesson.blocks.map((block, index) => {
          const key = `${id}-${lessonId}-${index}`;
          if (block.kind === "text")
            return <Prose key={key}>{block.body}</Prose>;
          if (block.kind === "data")
            return <DatasetCard key={key} id={block.id} />;
          if (block.kind === "question")
            return (
              <Reveal key={key} label={block.question}>
                {block.answer}
              </Reveal>
            );
          if (block.kind === "figures")
            return (
              <section key={key} className="figure-case">
                <h2>{block.title}</h2>
                <Prose>{block.context}</Prose>
                <div
                  className={`case-images${block.images.length > 1 ? " case-pair" : ""}`}
                >
                  {block.images.map((illustration) => {
                    const { alt, caption, source, topFrame } = illustration;
                    const src = "file" in illustration
                      ? asset(`illustrations/${illustration.file}`)
                      : illustration.url;
                    const image = "embed" in illustration && illustration.embed
                      ? <iframe src={src} title={alt} loading="lazy" />
                      : (
                        <img
                          src={src}
                          alt={alt}
                          loading="lazy"
                          style={topFrame && {
                            width: `min(100%, ${topFrame.width}px)`,
                            aspectRatio: `${topFrame.width} / ${topFrame.height}`,
                            maxHeight: "none",
                            objectFit: "cover",
                            objectPosition: "top",
                          }}
                        />
                      );
                    return (
                      <figure key={src}>
                        {source ? <a href={source}>{image}</a> : image}
                        {caption && <figcaption>{caption}</figcaption>}
                      </figure>
                    );
                  })}
                </div>
                {block.answer && (
                  <Reveal label="Réponse">{block.answer}</Reveal>
                )}
              </section>
            );
          const { exercise } = block;
          return (
            <section className="exercise" key={key}>
              <h2>{exercise.title}</h2>
              {exercise.prompt && <Prose>{exercise.prompt}</Prose>}
              {exercise.hint && (
                <Reveal label="Un indice">{exercise.hint}</Reveal>
              )}
              <RSandbox
                id={`lecon-${key}`}
                code={exercise.code}
                solution={exercise.solution}
              />
              {exercise.interpretation && (
                <Reveal label="Interpréter le résultat">
                  {exercise.interpretation}
                </Reveal>
              )}
            </section>
          );
        })}
      </article>
      <nav className="chapter-navigation" aria-label="Changer de leçon">
        <Link
          className="button"
          rel="prev"
          href={
            previous
              ? lessonPath(previous.module, previous.id)
              : chapterPath(id)
          }
        >
          <ArrowLeft size={17} /> {previous?.title ?? module.title}
        </Link>
        <Link
          className="button button-primary"
          rel={next ? "next" : undefined}
          href={next ? lessonPath(next.module, next.id) : "/"}
        >
          {next?.title ?? "Retour au programme"} <ArrowRight size={17} />
        </Link>
      </nav>
    </>
  );
}
