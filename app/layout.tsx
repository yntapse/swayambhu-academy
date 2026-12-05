import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://swayambhuacademy.com"),
  title: {
    default: "Swayambhu Academy | Live SQL & Data Engineering Courses",
    template: "%s | Swayambhu Academy",
  },
  description:
    "Live, project-based SQL, data engineering, analytics and Azure courses from Swayambhu Academy, with mentor guidance and career support.",
  keywords: [
    "edtech",
    "online courses",
    "SQL course",
    "SQL developer course",
    "data engineering course",
    "data analytics course",
    "Azure data engineering",
    "online IT training",
    "Mumbai data courses",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com",
    siteName: "Swayambhu Academy",
    title: "Swayambhu Academy | Live SQL & Data Engineering Courses",
    description:
      "Project-based SQL, data engineering, analytics and cloud learning with live mentors and career support.",
    images: [{ url: "/assets/swayambhu-logo.png", width: 1200, height: 1200, alt: "Swayambhu Academy logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swayambhu Academy | Live SQL & Data Engineering Courses",
    description:
      "Project-based SQL, data engineering, analytics and cloud learning with live mentors and career support.",
    images: ["/assets/swayambhu-logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
