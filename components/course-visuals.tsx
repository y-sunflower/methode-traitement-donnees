import { ArrowUpRight, ChartNoAxesCombined } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

const decimal = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });

export function HeroChart({ values }: { values: number[] }) {
  const points = values.map((value, i) => ({ x: 7 + i * 28.7, y: 100 - value * 50 }));
  const line = [
    ...points.map(({ x, y }) => `${x}% ${y - 1}%`),
    ...points.toReversed().map(({ x, y }) => `${x}% ${y + 1}%`),
  ].join(", ");
  const area = `${points.map(({ x, y }) => `${x}% ${y}%`).join(", ")}, ${points.at(-1)?.x}% 100%, ${points[0].x}% 100%`;
  const description = values.map((value, index) => `tour ${index + 1}, ${decimal.format(value)} €`).join(". ");
  return <figure className="hero-chart" aria-label={`Contributions moyennes. ${description}`}>
    <div className="hero-chart-top">
      <span className="hero-chart-icon"><ChartNoAxesCombined size={18} /></span>
      <div><strong>Contribution moyenne</strong><span>Jeu de coopération · GIPO</span></div>
      <Link href="/ressources/#cooperation" className="hero-chart-link" aria-label="Explorer les données GIPO"><ArrowUpRight size={16} /></Link>
    </div>
    <div className="preview-plot" aria-hidden="true">
      <div className="preview-y"><span>2 €</span><span>1 €</span><span>0 €</span></div>
      <div className="preview-grid">
        <div className="preview-area" style={{ clipPath: `polygon(${area})` }} />
        <div className="preview-line" style={{ clipPath: `polygon(${line})` }} />
        {points.map(({ x, y }, i) => <i key={i} style={{ left: `${x}%`, top: `${y}%` }} />)}
      </div>
      <div className="preview-x">{points.map(({ x }, i) => <span key={i} style={{ left: `${x}%` }}>Tour {i + 1}</span>)}</div>
    </div>
  </figure>;
}

export function BarComparison({ values }: { values: { label: string; part: number; n: number }[] }) {
  const maximum = 0.4;
  return <div className="chart-comparison">
    {[{ min: 0.26, title: "Axe tronqué" }, { min: 0, title: "Axe commençant à zéro" }].map(({ min, title }) => <figure key={title} className="comparison-figure">
      <figcaption>{title}</figcaption>
      <div className="comparison-bars" role="img" aria-label={`${title}, de ${percent.format(min)} à ${percent.format(maximum)}. ${values.map((entry) => `${entry.label}, ${percent.format(entry.part)}`).join(". ")}`}>
        <div className="comparison-axis"><span>{percent.format(maximum)}</span><span>{percent.format((min + maximum) / 2)}</span><span>{percent.format(min)}</span></div>
        {values.map(({ label, part }) => <div className="comparison-slot" key={label}>
          <div className="comparison-bar" style={{ "--height": `${100 * (part - min) / (maximum - min)}%` } as CSSProperties}><span>{percent.format(part)}</span></div>
          <span className="comparison-label">{label}</span>
        </div>)}
      </div>
      <p>Many Labs 1 · {values.map((entry) => `n = ${new Intl.NumberFormat("fr-FR").format(entry.n)}`).join(" / ")}</p>
    </figure>)}
  </div>;
}
