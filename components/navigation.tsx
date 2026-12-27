"use client";

import { ArrowUpRight, BookOpen, ChartNoAxesCombined, ChevronRight, CircleHelp, Database, GalleryHorizontalEnd, Menu, Terminal, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { modules } from "@/lib/course";

function Brand() {
  return <Link className="brand" href="/">
    <span className="brand-mark"><ChartNoAxesCombined size={21} strokeWidth={2.25} /></span>
    <span>Méthode & données<span className="brand-subtitle">M2 Psychologie sociale</span></span>
  </Link>;
}

export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const current = path.replace(/\/$/, "") || "/";
  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="header-nav" aria-label="Navigation principale">
          <Link href="/" aria-current={current === "/" || current.startsWith("/cours/") ? "page" : undefined}>Cours</Link>
          <Link href="/ressources/" aria-current={current === "/ressources" ? "page" : undefined}>Données & ressources</Link>
        </nav>
        <Link href="/atelier/" className="button header-workspace" aria-current={current === "/atelier" ? "page" : undefined}><Terminal size={17} /> Atelier R <ArrowUpRight size={14} /></Link>
        <button type="button" className="menu-toggle" aria-label={open ? "Fermer le menu du cours" : "Ouvrir le menu du cours"} aria-expanded={open} aria-controls="navigation-cours" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
    </header>
    {open && <button className="menu-backdrop" onClick={() => setOpen(false)} aria-label="Fermer le menu" tabIndex={-1} />}
    <aside className={`sidebar${open ? " sidebar-open" : ""}`} id="navigation-cours">
      <nav aria-label="Navigation du cours" onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setOpen(false); }}>
        <p className="nav-caption">Cours</p>
        <Link href="/" className="sidebar-link sidebar-overview" aria-current={current === "/" ? "page" : undefined}><BookOpen size={17} /> Vue d’ensemble</Link>
        <p className="nav-caption nav-caption-spaced">Programme</p>
        {modules.map((module) => {
          const route = `/cours/${module.id}`;
          const selected = current === route;
          return <div key={module.id}>
            <Link href={`${route}/`} className="sidebar-link module-link" aria-current={selected ? "page" : undefined}><span className={`sidebar-number tone-${module.tone}`}>{module.number}</span><span>{module.title}</span>{selected && <ChevronRight className="sidebar-arrow" size={14} />}</Link>
            {selected && <ul className="sidebar-sections">{module.sections.map((entry) => <li key={entry.id}><a href={`#${entry.id}`}>{entry.title}</a></li>)}</ul>}
          </div>;
        })}
        <p className="nav-caption nav-caption-spaced">Pratique</p>
        <Link href="/atelier/" className="sidebar-link" aria-current={current === "/atelier" ? "page" : undefined}><Terminal size={17} /> Atelier R</Link>
        <Link href="/ressources/" className="sidebar-link" aria-current={current === "/ressources" ? "page" : undefined}><Database size={16} /> Données & ressources</Link>
      </nav>
      <div className="sidebar-foot"><GalleryHorizontalEnd size={17} /> <span>M2 Psychologie sociale</span></div>
    </aside>
  </>;
}

export function Breadcrumb({ label }: { label: string }) {
  return <nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Cours</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{label}</span></nav>;
}

export function SiteFooter() {
  return <footer className="site-footer"><span>Méthode et traitement des données · Applications – 2</span><Link href="/ressources/#aide"><CircleHelp size={15} /> Aide & ressources</Link></footer>;
}
