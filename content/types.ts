import type { DatasetId } from "@/lib/datasets";

export type Exercise = {
  title: string;
  code: string;
  prompt?: string;
  hint?: string;
  solution?: string;
  interpretation?: string;
};

export type LessonBlock =
  | { kind: "text"; body: string }
  | { kind: "data"; id: DatasetId }
  | { kind: "exercise"; exercise: Exercise }
  | { kind: "question"; question: string; answer: string }
  | { kind: "note"; title: string; body: string }
  | { kind: "comparison" };

export type Lesson = { intro: string; blocks: LessonBlock[] };

export const prose = (body: string): LessonBlock => ({ kind: "text", body });
export const data = (id: DatasetId): LessonBlock => ({ kind: "data", id });
export const exercise = (spec: Exercise): LessonBlock => ({ kind: "exercise", exercise: spec });
export const question = (question: string, answer: string): LessonBlock => ({ kind: "question", question, answer });
export const note = (title: string, body: string): LessonBlock => ({ kind: "note", title, body });
