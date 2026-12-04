import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swayambhu Academy | Industry-ready data careers",
  description:
    "Live SQL, data engineering, analytics and cloud programs with real projects, expert mentorship and career support.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
