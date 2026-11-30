import Link from "next/link";
import { Footer } from "../components/Footer";
import { SiteHeader } from "../components/SiteHeader";

const paths = [
  ["Career foundations", "Build fluency in the habits, tools, and concepts modern technical work demands."],
  ["Applied tracks", "Turn a focused curriculum into portfolio-quality work with structured practice."],
  ["Career momentum", "Use feedback, guidance, and an intentional plan to make your next move."],
];

export default function Home() {
  return <main><SiteHeader />
    <section className="hero"><div className="hero-copy"><p className="eyebrow">CAREER-FOCUSED TECH EDUCATION</p><h1>Build the skills that make your next move inevitable.</h1><p className="lede">Practical learning for ambitious people who want to turn focused effort into credible technical momentum.</p><div className="actions"><Link className="button" href="/programs">Explore programs</Link><Link className="text-link" href="/book-a-call">Talk through your path</Link></div></div><div className="hero-visual"><div className="hero-photo" role="img" aria-label="Student working at a laptop"/><div className="hero-note"><span className="note-dot"/>Built for deliberate progress<p>Guided practice, useful feedback, real direction.</p></div></div></section>
    <section className="statement"><p className="eyebrow">THE SWAYAMBHU DIFFERENCE</p><h2>Less noise. More focused, repeatable progress.</h2><p>We make a technical career transition feel concrete: what to learn, how to practice, and how to show the work with confidence.</p></section>
    <section id="method" className="section section-tint"><div className="section-heading"><p className="eyebrow">A CLEARER WAY FORWARD</p><h2>One disciplined system, from first step to stronger signal.</h2></div><div className="path-grid">{paths.map(([title, copy], index) => <article className="path-card" key={title}><span className="step">0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="program-preview"><div><p className="eyebrow">PRACTICAL, NOT GENERIC</p><h2>Programs built around outcomes you can show.</h2><p>Each track blends guided material with hands-on work, checkpoints, and thoughtful career context.</p><Link className="text-link" href="/programs">View all programs</Link></div><div className="program-list"><article><span>01</span><div><h3>Data & analytics</h3><p>Learn to turn questions into useful, legible analysis.</p></div></article><article><span>02</span><div><h3>Product & design</h3><p>Practice clear thinking through interface and product decisions.</p></div></article><article><span>03</span><div><h3>Engineering foundations</h3><p>Develop the building blocks for thoughtful technical work.</p></div></article></div></section>
    <section className="quote"><p>“A career shift is not one giant leap. It is a series of deliberate signals that add up.”</p><span>THE SWAYAMBHU APPROACH</span></section>
    <section className="cta"><div><p className="eyebrow">START WITH CLARITY</p><h2>Make the next step a real one.</h2></div><Link className="button button-light" href="/book-a-call">Book a career call</Link></section><Footer />
  </main>;
}
