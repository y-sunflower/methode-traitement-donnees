import type { DatasetId } from "@/lib/datasets";

export type Exercise = {
  title: string;
  code: string;
  prompt?: string;
  hint?: string;
  solution?: string;
  interpretation?: string;
};

export type Illustration = ({ file: string } | { url: string; embed?: true }) & {
  alt: string;
  caption?: string;
  source?: string;
  topFrame?: { width: number; height: number };
};

export type LessonBlock =
  | { kind: "text"; body: string }
  | { kind: "data"; id: DatasetId }
  | { kind: "exercise"; exercise: Exercise }
  | { kind: "question"; question: string; answer: string }
  | { kind: "figures"; title: string; context: string; images: Illustration[]; answer?: string };

export type Lesson = { blocks: LessonBlock[] };

export const prose = (body: string): LessonBlock => ({ kind: "text", body });
export const data = (id: DatasetId): LessonBlock => ({ kind: "data", id });
export const exercise = (spec: Exercise): LessonBlock => ({ kind: "exercise", exercise: spec });
export const question = (question: string, answer: string): LessonBlock => ({ kind: "question", question, answer });
export const figures = (title: string, context: string, images: Illustration[], answer?: string): LessonBlock => ({ kind: "figures", title, context, images, answer });
