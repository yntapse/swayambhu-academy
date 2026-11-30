import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swayambhu Academy | Build your technical career",
  description: "Career-focused technical learning for ambitious builders.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
