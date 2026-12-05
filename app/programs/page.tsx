import { StitchFrame } from "../../components/StitchFrame";

export const metadata = {
  title: "Online Data Engineering, SQL & Analytics Courses",
  description:
    "Explore Swayambhu Academy’s live online programs in SQL, data engineering, data analytics, Azure, Databricks and modern data platforms.",
  alternates: { canonical: "/programs" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com/programs",
    title: "Online Data Engineering, SQL & Analytics Courses | Swayambhu Academy",
    description:
      "Explore live, project-based online programs in SQL, data engineering, analytics, Azure and Databricks.",
    images: [{ url: "/assets/swayambhu-logo.png", alt: "Swayambhu Academy logo" }],
  },
};

export default function Programs() {
  return <StitchFrame src="/stitch/programs.html" title="Swayambhu Academy programs" />;
}
