import Header from "@/components/Header";
import ClientReviews from "@/components/ClientReviews";
import Footer from "@/components/Footer";

export default function ReviewsPage() {
  return (
    <main>
      <Header />
      <div className="pt-20 bg-ink-50 dark:bg-ink-900">
        <ClientReviews />
      </div>
      <Footer />
    </main>
  );
}
