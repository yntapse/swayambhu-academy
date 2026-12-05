import { StitchFrame } from "../components/StitchFrame";
import { StructuredData } from "../components/StructuredData";

export const metadata = {
  title: "Live SQL, Data Engineering & Online IT Courses",
  description:
    "Swayambhu Academy offers live SQL, data engineering, analytics and Azure courses with real projects, expert mentors and career support.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Swayambhu Academy",
            url: "https://swayambhuacademy.com",
            logo: "https://swayambhuacademy.com/assets/swayambhu-logo.png",
            email: "info@swayambhuacademy.com",
            telephone: "+91 98671 06569",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Mumbai",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            areaServed: "IN",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "admissions",
              telephone: "+91 98671 06569",
              email: "info@swayambhuacademy.com",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Swayambhu Academy",
            url: "https://swayambhuacademy.com",
            description:
              "Live, project-based SQL, data engineering, analytics and cloud courses.",
          },
        ]}
      />
      <StitchFrame src="/stitch/home.html" title="Swayambhu Academy home" />
    </>
  );
}
