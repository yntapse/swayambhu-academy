import type { Metadata } from "next";
import { StitchFrame } from "../../components/StitchFrame";
import { StructuredData } from "../../components/StructuredData";

export const metadata: Metadata = {
  title: "30-Day SQL Developer Program | Live SQL Course",
  description:
    "Join a 30-day live SQL Developer Program with 12 modules, 35+ live hours, four industry projects, interview preparation and career support.",
  keywords: ["SQL developer course", "live SQL course", "SQL training Mumbai", "online SQL course", "SQL interview preparation"],
  alternates: { canonical: "/sql-masterclass" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com/sql-masterclass",
    title: "30-Day SQL Developer Program | Live SQL Course | Swayambhu Academy",
    description:
      "Join a live, project-based SQL developer program with practical labs, interview preparation and career support.",
    images: [{ url: "/assets/swayambhu-logo.png", alt: "Swayambhu Academy logo" }],
  },
};

export default function SqlMasterclassPage() {
  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: "30-Day SQL Developer Program",
            description:
              "Live SQL training from database fundamentals to advanced querying, performance tuning, administration and real industry projects.",
            url: "https://swayambhuacademy.com/sql-masterclass",
            provider: {
              "@type": "Organization",
              name: "Swayambhu Academy",
              url: "https://swayambhuacademy.com",
            },
            educationalLevel: "Beginner to advanced",
            courseMode: "online",
            inLanguage: "en-IN",
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              ["I’m a beginner. Can I join?", "Yes. The program starts with database fundamentals and builds step by step."],
              ["What if I’m working?", "Sessions are recorded, so you can learn at your own pace when you miss a live class."],
              ["What if I’m not confident yet?", "Practicals, mock interviews and career guidance are included specifically to build applied confidence."],
              ["Will I get a job?", "No responsible academy can promise a job. Swayambhu provides a structured program, projects, interview preparation, resume support and mentorship. Outcomes depend on effort and consistency."],
            ].map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          },
        ]}
      />
      <StitchFrame src="/stitch/sql-masterclass.html" title="Swayambhu Academy SQL Developer Program" />
    </>
  );
}
