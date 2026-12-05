"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" className={diagonal ? "diagonal" : ""}><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" /></svg>;
}
export function Logo() {
  return <Link href="/" className="logo" aria-label="Vijay Contracting home"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M2 5h10l10 23L32 5h10L24 42h-5z" fill="currentColor"/><path d="m17 5 5 12 5-12z" fill="currentColor"/></svg><span>VIJAY<small>CONTRACTING LTD.</small></span></Link>;
}
const nav = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Updates", "/updates"], ["Contact", "/contact"]];
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <><div className="topbar"><span>WALLS. CEILINGS. INTERIORS.</span><span>Built with care. Finished with pride.<i /></span></div><header className="header"><Logo /><nav className={open ? "nav open" : "nav"} aria-label="Main navigation">{nav.map(([name, href]) => <Link onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "active" : ""} key={href} href={href}>{name}</Link>)}</nav><Link className="button header-cta" href="/contact">Request a quote <Arrow diagonal /></Link><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close −" : "Menu +"}</button></header></>;
}
export function CTA() {
  return <section className="cta"><div><span className="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</span><h2>LET’S BUILD<br />SOMETHING <span>RIGHT.</span></h2></div><div><p>A new build. A fresh start. A space that needs more.<br />Tell us what you have in mind.</p><Link className="button white" href="/contact">Let’s talk about your project <Arrow diagonal /></Link></div><span className="cta-decoration" aria-hidden="true">V</span></section>;
}
export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Logo /><p>Walls. Ceilings. Interiors.<br />Built with quality.</p></div><div><span className="eyebrow">EXPLORE</span><div className="footer-nav">{nav.slice(1).map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</div></div><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><Link className="footer-contact" href="/contact">Let’s get to work. <Arrow diagonal /></Link><p>Commercial & residential construction</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Vijay Contracting Ltd.</span><span>BUILT ON DETAILS. DEFINED BY QUALITY.</span><Link href="/privacy">Privacy policy</Link></div></footer>;
}
