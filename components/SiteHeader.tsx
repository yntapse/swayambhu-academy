import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/"><span className="brand-mark">S</span><span>Swayambhu<span className="brand-light">Academy</span></span></Link>
      <nav aria-label="Primary navigation">
        <Link href="/programs">Programs</Link>
        <Link href="/services">Services</Link>
        <a href="/#companies">Companies</a>
        <Link href="/contact">Contact</Link>
        <Link href="/portal">Student portal</Link>
      </nav>
      <Link className="button button-small" href="/book-a-call">Book a career call</Link>
    </header>
  );
}
