import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BuiltIn, GetBluto, Hero, MakeATool, NoAds, NotesAndVoice, PricingTeaser, SayItOnce, Sharing } from "@/components/site/home";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-page">
        <Hero />
        <SayItOnce />
        <MakeATool />
        <BuiltIn />
        <Sharing />
        <NotesAndVoice />
        <NoAds />
        <PricingTeaser />
        <GetBluto />
      </main>
      <Footer />
    </>
  );
}
