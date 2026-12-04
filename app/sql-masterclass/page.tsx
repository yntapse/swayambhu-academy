import type { Metadata } from "next";
import { StitchFrame } from "../../components/StitchFrame";

export const metadata: Metadata = {
  title: "30-Day SQL Developer Program | Swayambhu Academy",
  description:
    "Live SQL training, four industry projects, interview preparation and career support from Swayambhu Academy.",
};

export default function SqlMasterclassPage() {
  return <StitchFrame src="/stitch/sql-masterclass.html" title="Swayambhu Academy SQL Developer Program" />;
}
