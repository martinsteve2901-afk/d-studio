"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/config/site";
export default function Navbar() {
  const [o, setO] = useState(false); const p = usePathname();
  const cur = (h: string) => (h === "/" ? p === "/" : p.startsWith(h)) ? "page" : undefined;
  return (<header><div className="wrap">
    <Link className="logo" href="/" aria-label="D/Studio home">D<i>/</i>Studio</Link>
    <nav aria-label="Main">{nav.map(([l, h]) => <Link key={h} href={h} aria-current={cur(h)}>{l}</Link>)}<Link className="btn" href="/contact">Let’s talk ↗</Link></nav>
    <button className="mb" aria-expanded={o} aria-controls="mp" onClick={() => setO(!o)}>{o ? "Close" : "Menu"}</button>
  </div><div id="mp" className={`mp${o ? " open" : ""}`}><div>{nav.map(([l, h]) => <Link key={h} href={h} tabIndex={o ? 0 : -1} onClick={() => setO(false)}>{l}</Link>)}</div></div></header>);
}
