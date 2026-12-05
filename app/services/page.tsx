import { StitchFrame } from "../../components/StitchFrame";

export const metadata = {
  title: "Career Guidance, Placement Support & IT Training",
  description:
    "Get practical placement guidance, live online and offline IT courses, career counselling, certification support and data career mentorship.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com/services",
    title: "Career Guidance, Placement Support & IT Training | Swayambhu Academy",
    description:
      "Build job-ready data skills with practical training, placement guidance, certification support and mentorship.",
    images: [{ url: "/assets/swayambhu-logo.png", alt: "Swayambhu Academy logo" }],
  },
};

export default function Services() {
  return <StitchFrame src="/stitch/services.html" title="Swayambhu Academy services" />;
}
