export { type Exercise, type Lesson, type LessonBlock } from "./types";
import { bonnesPratiques } from "./bonnes-pratiques";
import { ggplot2 } from "./ggplot2";
import { preparation } from "./preparation";

export const lessons = { preparation, ggplot2, "bonnes-pratiques": bonnesPratiques };
