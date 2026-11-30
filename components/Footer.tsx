import Link from "next/link";

export function Footer() {
  return <footer className="footer"><div className="footer-grid"><div><p className="eyebrow">SWAYAMBHU ACADEMY</p><h2>Serious learning for work that matters.</h2></div><div><p className="footer-label">Explore</p><Link href="/programs">Programs</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link><Link href="/book-a-call">Book a call</Link><Link href="/portal">Student portal</Link></div><div><p className="footer-label">Start here</p><p>Choose a focused learning path, get clear feedback, and keep moving.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Swayambhu Academy</span><span>Built for the long game.</span></div></footer>;
}
