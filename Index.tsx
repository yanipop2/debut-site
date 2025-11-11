import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Films from "@/components/Films";
import Gallery from "@/components/Gallery";
import News from "@/components/News";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Films />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
