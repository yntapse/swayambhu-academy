import Link from "next/link";
import { Footer } from "../../components/Footer";
import { SiteHeader } from "../../components/SiteHeader";

const programs = [
  ["Data & Analytics", "Make sound decisions with data.", "A structured path through analysis, visual communication, and portfolio-ready problem solving."],
  ["Product & UX", "Turn insight into useful interfaces.", "Learn a practical process for research, product thinking, interface design, and strong presentation."],
  ["Software Foundations", "Build with confidence.", "A hands-on grounding in the technical habits that support thoughtful, reliable software work."],
];
export default function Programs() { return <main><SiteHeader /><section className="page-hero"><p className="eyebrow">PROGRAMS</p><h1>Choose a focused path. Build a body of work.</h1><p className="lede">Designed for learners who prefer clarity, practice, and tangible progress over endless content.</p></section><section className="programs-grid">{programs.map(([title, subtitle, copy], index) => <article className="program-card" key={title}><span className="step">0{index + 1}</span><p className="eyebrow">{subtitle}</p><h2>{title}</h2><p>{copy}</p><Link className="text-link" href="/book-a-call">Discuss this program</Link></article>)}</section><section className="section section-tint compact"><div className="section-heading"><p className="eyebrow">HOW EACH PROGRAM WORKS</p><h2>Learn the essentials. Practice the work. Present with purpose.</h2></div><div className="path-grid"><article className="path-card"><h3>Focused material</h3><p>Clear concepts, arranged in a sequence that respects your time.</p></article><article className="path-card"><h3>Applied practice</h3><p>Exercises that turn knowledge into decisions you can explain.</p></article><article className="path-card"><h3>Career context</h3><p>Useful guidance for framing your strengths and next steps.</p></article></div></section><Footer /></main>; }
