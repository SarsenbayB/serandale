import Footer from "@/src/components/Footer/Footer";
import Header from "@/src/components/Header/Header";
import Hero from "@/src/components/Hero/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      <Hero />
      <Footer />
    </main>
  );
}