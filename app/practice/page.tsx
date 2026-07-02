import Header from "@/components/Header";
import PracticeAreas from "@/components/PracticeAreas";
import Footer from "@/components/Footer";

export default function PracticePage() {
  return (
    <main>
      <Header />
      <div className="pt-20">
        <PracticeAreas />
      </div>
      <Footer />
    </main>
  );
}
