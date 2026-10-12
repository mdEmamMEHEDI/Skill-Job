import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-slate-800 text-slate-50">
      <main className="mx-auto max-w-7xl">
        <Hero />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;