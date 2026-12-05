import { StitchFrame } from "../../components/StitchFrame";

export const metadata = {
  title: "Book a Free Career Call",
  description:
    "Speak with Swayambhu Academy about the right SQL, data engineering or analytics learning path for your career goals.",
  alternates: { canonical: "/book-a-call" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com/book-a-call",
    title: "Book a Free Career Call | Swayambhu Academy",
    description:
      "Get guidance on the right SQL, data engineering or analytics learning path for your career goals.",
    images: [{ url: "/assets/swayambhu-logo.png", alt: "Swayambhu Academy logo" }],
  },
};

export default function BookACall() {
  return <StitchFrame src="/stitch/book-a-call.html" title="Book a free career call" />;
}
