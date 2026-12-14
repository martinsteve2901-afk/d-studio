import Link from "next/link";
export default function NotFound() { return <section className="ph"><div className="wrap"><h1>That page isn’t here.</h1><p className="lead">Try the home page or tell us what you were looking for.</p><div className="btnrow"><Link className="btn fill" href="/">Back home</Link><Link className="btn" href="/contact">Contact us</Link></div></div></section>; }
