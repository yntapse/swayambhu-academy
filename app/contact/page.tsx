import { StitchFrame } from "../../components/StitchFrame";

export const metadata = {
  title: "Contact Swayambhu Academy for Courses & Career Guidance",
  description:
    "Contact Swayambhu Academy in Mumbai about SQL courses, data engineering training, placement support and career guidance.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://swayambhuacademy.com/contact",
    title: "Contact Swayambhu Academy for Courses & Career Guidance",
    description:
      "Speak with Swayambhu Academy about SQL, data engineering, analytics courses and career support.",
    images: [{ url: "/assets/swayambhu-logo.png", alt: "Swayambhu Academy logo" }],
  },
};

export default function Contact() {
  return <StitchFrame src="/stitch/contact.html" title="Contact Swayambhu Academy" />;
}
