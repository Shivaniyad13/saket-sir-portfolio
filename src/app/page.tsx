import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Initiatives from "@/components/Initiatives";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Activity from "@/components/Activity";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Initiatives />
        <Skills />
        <Education />
        <Activity />
      </main>
      <Footer />
    </>
  );
}
