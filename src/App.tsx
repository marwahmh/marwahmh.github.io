import { HashRouter, Route, Routes } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Footer from '@/components/Footer';
import ProjectPage from '@/pages/ProjectPage';
import { useHomeScroll } from '@/lib/navigation';

function Home() {
  useHomeScroll();

  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <div id="top" className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
