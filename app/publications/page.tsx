import Header from "@/components/Header";
import Publications from "@/components/Publications";
import Footer from "@/components/Footer";

export default function PublicationsPage() {
  return (
    <main>
      <Header />
      <div className="pt-20">
        <Publications />
      </div>
      <Footer />
    </main>
  );
}
