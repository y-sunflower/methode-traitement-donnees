export { type Exercise, type Lesson, type LessonBlock } from "./types";
import { bonnesPratiques, theorieDataviz } from "./bonnes-pratiques";
import { ggplot2 } from "./ggplot2";
import { preparation } from "./preparation";

export const lessons = {
  preparation,
  "theorie-dataviz": theorieDataviz,
  ggplot2,
  "bonnes-pratiques": bonnesPratiques,
};
