import Extracurricular from "./sections/Extracurricular";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Experience from "./sections/Experience";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Achievements from "./sections/Achievements";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />

        <Experience />
        <Education />
        <Certifications />
        <Extracurricular />

        <Contact />
      </main>
    </>
  );
}

export default App;






