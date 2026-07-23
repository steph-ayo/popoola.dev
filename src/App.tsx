import Nav from "./Nav";
import Hero from "./Hero";
import Stack from "./Stack";
// import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text font-body selection:bg-accent selection:text-bg">
      <Nav />
      <main>
        <Hero />
        <Stack />
        {/* <Experience /> */}
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
