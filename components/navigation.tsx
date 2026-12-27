"use client";

import { ChartNoAxesCombined, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { chapterPath, courseTitle, lessonPath, modules } from "@/lib/course";

export function Navigation() {
  const path = `${usePathname().replace(/\/$/, "")}/`;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark"><ChartNoAxesCombined size={20} aria-hidden="true" /></span>
          <span>{courseTitle}</span>
        </Link>
        <button type="button" className="menu-toggle" aria-label={open ? "Fermer le menu du cours" : "Ouvrir le menu du cours"} aria-expanded={open} aria-controls="navigation-cours" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
    </header>
    {open && <button className="menu-backdrop" onClick={() => setOpen(false)} aria-label="Fermer le menu" tabIndex={-1} />}
    <aside className={`sidebar${open ? " sidebar-open" : ""}`} id="navigation-cours">
      <nav aria-label="Navigation du cours" onClick={(event) => { if ((event.target as Element).closest("a")) setOpen(false); }}>
        {modules.map((module) => {
          const route = chapterPath(module.id);
          const selected = path.startsWith(route);
          return <div key={module.id}>
            <Link href={route} className="sidebar-link" aria-current={path === route ? "page" : undefined}>{module.title}</Link>
            {selected && <ul className="sidebar-sections">{module.sections.map((entry) => {
              const href = lessonPath(module.id, entry.id);
              return <li key={entry.id}><Link href={href} aria-current={path === href ? "page" : undefined}>{entry.title}</Link></li>;
            })}</ul>}
          </div>;
        })}
      </nav>
    </aside>
  </>;
}
