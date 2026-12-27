import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { chapterPath, courseTitle, lessonPath, modules } from "@/lib/course";

export default function HomePage() {
  return <>
    <header className="home-header">
      <h1>{courseTitle}</h1>
      <Link className="button button-primary" href={lessonPath("preparation", "premiers-pas")}>Commencer le cours <ArrowRight size={17} /></Link>
    </header>
    <nav aria-label="Programme du cours">
      <ol className="chapter-list">
        {modules.map((module) => <li key={module.id}>
          <Link href={chapterPath(module.id)}>{module.title}<ArrowRight size={17} aria-hidden="true" /></Link>
        </li>)}
      </ol>
    </nav>
  </>;
}
