import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import OurTeam from "@/components/OurTeam";
import Gallery from "@/components/Gallery";
import ProminentClients from "@/components/ProminentClients";
import PracticeAreas from "@/components/PracticeAreas";
import Process from "@/components/Process";
import Publications from "@/components/Publications";
import ClientReviews from "@/components/ClientReviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <OurTeam />
      <Gallery />
      <ProminentClients />
      <PracticeAreas />
      <Process />
      <Publications />
      <ClientReviews />
      <Contact />
      <Footer />
      <ChatBot />
    </main>
  );
}
