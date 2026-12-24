import {
  CelebrationsTimeline,
  CinematicOpening,
  CountdownTimer,
  DressCodeSection,
  FooterSection,
  RsvpForm,
  ScratchDateReveal,
  VenuesSection,
  WeddingInvitation,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-starry-grain text-ivory">
      <CinematicOpening />
      <ScratchDateReveal />
      <WeddingInvitation />
      <CelebrationsTimeline />
      <VenuesSection />
      <CountdownTimer />
      <DressCodeSection />
      <RsvpForm />
      <FooterSection />
    </main>
  );
}
