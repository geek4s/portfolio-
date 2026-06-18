import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Ideas from "./components/Ideas";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Ideas />
      <Projects />
      <Skills />

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>
    </>
  );
}

export default App;