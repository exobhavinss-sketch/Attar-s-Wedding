import { CinematicOpening } from "@/components/sections/CinematicOpening";
import { ScratchDateReveal } from "@/components/sections/ScratchDateReveal";
import { WeddingInvitation } from "@/components/sections/WeddingInvitation";
import { CelebrationsTimeline } from "@/components/sections/CelebrationsTimeline";
import { CountdownTimer } from "@/components/sections/CountdownTimer";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { RsvpForm } from "@/components/sections/RsvpForm";
import { FooterSection } from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-starry-grain text-ivory">
      <CinematicOpening />
      <ScratchDateReveal />
      <WeddingInvitation />
      <CelebrationsTimeline />
      <CountdownTimer />
      <DressCodeSection />
      <RsvpForm />
      <FooterSection />
    </main>
  );
}
