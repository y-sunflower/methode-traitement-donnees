import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, Clock3, Database, Layers3, ScanEye, Terminal } from "lucide-react";
import Link from "next/link";
import { Breadcrumb } from "@/components/navigation";
import { HeroChart } from "@/components/course-visuals";
import { courseSubtitle, courseTitle, modules } from "@/lib/course";
import { cooperationTrend } from "@/lib/course-stats";

const icons = [Database, ChartNoAxesCombined, ScanEye];

export default async function HomePage() {
  const trend = await cooperationTrend();
  return <div className="overview">
    <Breadcrumb label="Vue d’ensemble" />
    <section className="hero" aria-labelledby="course-title">
      <div className="hero-copy">
        <p className="course-level"><span /> Master 2 · Psychologie sociale</p>
        <h1 id="course-title">{courseTitle}</h1>
        <p className="hero-subtitle">{courseSubtitle}</p>
        <p className="hero-description">Des données de recherche aux graphiques. Apprenez à préparer, représenter et interpréter des données de psychologie sociale avec R.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/cours/preparation/">Commencer le cours <ArrowRight size={17} /></Link>
          <Link className="button" href="/atelier/"><Terminal size={17} /> Ouvrir l’atelier R</Link>
        </div>
      </div>
      <div className="hero-visual"><HeroChart values={trend} /></div>
    </section>
    <section className="program" aria-labelledby="programme">
      <div className="section-heading">
        <div><h2 id="programme">Programme du cours</h2><p>De la première inspection à la figure finale.</p></div>
        <div className="program-duration"><Clock3 size={16} /> 8 heures</div>
      </div>
      <div className="module-grid">
        {modules.map((module, index) => {
          const Icon = icons[index];
          return <Link href={`/cours/${module.id}/`} className="module-card" key={module.id}>
            <div className="module-card-top"><span className={`module-icon tone-${module.tone}`}><Icon size={21} strokeWidth={1.85} /></span><span className="card-duration"><Clock3 size={14} /> {module.duration}</span></div>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <span className="module-card-link">Voir le chapitre <ArrowRight size={15} /></span>
          </Link>;
        })}
      </div>
    </section>
    <section className="overview-tools" aria-label="Outils du cours">
      <Link href="/atelier/" className="tool-card"><span className="tool-icon"><Terminal size={20} /></span><span><strong>Atelier R</strong><small>Éditeur, console et graphiques dans le navigateur.</small></span><ArrowUpRight size={17} /></Link>
      <Link href="/ressources/#jeux-de-donnees" className="tool-card"><span className="tool-icon"><Layers3 size={20} /></span><span><strong>Jeux de données</strong><small>Explorez les réponses, contributions et sources de trois études.</small></span><ArrowUpRight size={17} /></Link>
    </section>
  </div>;
}
