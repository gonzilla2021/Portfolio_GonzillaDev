import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MotionTransition from "./components/MotionTransition";
import MatrixBackground from "./components/MatrixBackground";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-darkBg
                    bg-gradient-cover text-white pb-24">

      {/* Capa del fondo animado */}
      <MatrixBackground />

      {/* Capa superior: todo el contenido del portfolio */}
      <div className="relative z-10 pb-24">

      <MotionTransition direction="top">
        <Header />
      </MotionTransition>

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Navbar />
      </div>
    </div>
  );
}

export default App;