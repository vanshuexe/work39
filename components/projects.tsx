"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { sectors } from "@/lib/content";
import { Arrow } from "./site";
export default function Projects() {
  const params = useSearchParams();
  const initial = params.get("category")?.toUpperCase();
  const [filter, setFilter] = useState(initial && ["COMMERCIAL", "RESIDENTIAL", "SPECIALTY"].includes(initial) ? initial : "ALL");
  return <><div className="filters" aria-label="Filter project types">{["ALL", "COMMERCIAL", "RESIDENTIAL", "SPECIALTY"].map(item => <button aria-pressed={filter === item} className={filter === item ? "selected" : ""} key={item} onClick={() => setFilter(item)}>{item === "ALL" ? "All spaces" : item.toLowerCase()}</button>)}</div><div className="portfolio-grid">{sectors.filter(s => filter === "ALL" || s.tag === filter).map(s => <article key={s.name}><div className="project-image"><img src={s.image} alt={`Illustrative ${s.name.toLowerCase()}`} /><span className="image-tag">ILLUSTRATIVE</span></div><div className="portfolio-content"><span className="eyebrow">{s.tag}</span><h3>{s.name}</h3><p>{s.scope}</p><Link className="text-link" href={`/contact?service=${encodeURIComponent(s.name)}`}>Discuss a similar project <Arrow diagonal /></Link></div></article>)}</div></>;
}
