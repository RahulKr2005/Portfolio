import { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import ProjectCaseStudy from "./components/Projects/ProjectCaseStudy";
import Education from "./components/Education/Education";
import Achievements from "./components/Achievements/Achievements";
import ExperienceCertifications from "./components/Experience/ExperienceCertifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from './components/BlurBlob';
import { ProjectsInfo } from "./constants";

const getProjectSlugFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get("project");
};

const App = () => {
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(getProjectSlugFromUrl);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedProjectSlug(getProjectSlugFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const selectedProject = selectedProjectSlug
    ? ProjectsInfo.find((p) => p.slug === selectedProjectSlug && p.caseStudy)
    : null;

  const handleSelectProject = (slug) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", slug);
    window.history.pushState({}, "", url);
    setSelectedProjectSlug(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExitCaseStudy = (sectionId = "projects") => {
    if (selectedProjectSlug) {
      const url = new URL(window.location.href);
      url.searchParams.delete("project");
      window.history.pushState({}, "", url);
      setSelectedProjectSlug(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="bg-[#030014] text-white min-h-screen relative overflow-x-hidden selection:bg-purple-500 selection:text-white font-sans">

      {/* Ambient Radial Gradient Blobs */}
      <BlurBlob position={{ top: '15%', left: '10%' }} size={{ width: '35%', height: '40%' }} />
      <BlurBlob position={{ top: '40%', left: '70%' }} size={{ width: '35%', height: '40%' }} />
      <BlurBlob position={{ top: '65%', left: '20%' }} size={{ width: '35%', height: '40%' }} />
      <BlurBlob position={{ top: '85%', left: '65%' }} size={{ width: '35%', height: '35%' }} />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>
      
      {/* App Content */}
      <div className="relative z-10">
        <Navbar onNavigateSection={handleExitCaseStudy} />
        {selectedProject ? (
          <ProjectCaseStudy
            project={selectedProject}
            onBack={() => handleExitCaseStudy("projects")}
          />
        ) : (
          <>
            <About />
            <Skills />
            <Projects onSelectProject={handleSelectProject} />
            <Achievements />
            <ExperienceCertifications />
            <Education />
            <Contact />
          </>
        )}
        <Footer />
      </div>

    </div>
  );
};

export default App;
