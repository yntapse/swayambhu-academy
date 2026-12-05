import Link from "next/link";
import { Footer } from "../../components/Footer";
import { SiteHeader } from "../../components/SiteHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Portal",
  robots: { index: false, follow: false },
};
export default function Portal() { return <main><SiteHeader /><section className="portal-page"><div className="portal-heading"><p className="eyebrow">STUDENT PORTAL</p><h1>Keep your work in motion.</h1><p className="lede">A calm space for tracking your current program, practice rhythm, and next session.</p></div><div className="dashboard"><aside><span className="brand-mark">S</span><p>Student space</p><a href="#today">Today</a><a href="#program">My program</a><a href="#notes">Notes</a></aside><div className="dashboard-main"><div className="dashboard-top"><div><p className="eyebrow">MONDAY, 30 NOVEMBER</p><h2>Good morning, learner.</h2></div><span className="status">In progress</span></div><section id="today" className="session-card"><p className="eyebrow">NEXT SESSION</p><h3>Turn observations into an analysis story</h3><p>45 minutes · Guided practice</p><div className="progress"><span /></div><small>4 of 7 modules complete</small></section><div className="dashboard-cards"><article id="program"><p className="eyebrow">CURRENT PROGRAM</p><h3>Data & Analytics</h3><p>Foundation track</p></article><article id="notes"><p className="eyebrow">PRACTICE STREAK</p><h3>3 weeks</h3><p>Keep the rhythm steady.</p></article></div></div></div><Link className="text-link portal-return" href="/">Return to academy home</Link></section><Footer /></main>; }
