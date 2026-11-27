import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavSection, Project, Credential } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AboutView } from './components/AboutView';
import { CaseStudiesView } from './components/CaseStudiesView';
import { InteractiveSimulations } from './components/InteractiveSimulations';
import { CredentialsSection } from './components/CredentialsSection';
import { CredentialDetailModal } from './components/CredentialDetailModal';
import { ATSResumeModal } from './components/ATSResumeModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [currentSection, setCurrentSection] = useState<NavSection>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCVOpen, setIsCVOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: NavSection) => {
    setCurrentSection(section);
    scrollToTop();
  };

  return (
    <div className="min-h-screen text-slate-800 antialiased selection:bg-yellow-200 selection:text-black">
      {/* Outer Margined Grid Container matching design */}
      <div className="grid-frame min-h-screen border-x border-slate-300 max-w-6xl mx-auto px-4 sm:px-8 py-6 relative bg-white/40 shadow-xs">
        {/* Main Header */}
        <Header
          currentSection={currentSection}
          onNavigate={handleNavigate}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenCV={() => setIsCVOpen(true)}
        />

        {/* View Switcher with Smooth Cross-Fade Transitions */}
        <AnimatePresence mode="wait">
          {currentSection === 'home' && (
            <motion.main
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroSection
                onOpenContact={() => setIsContactOpen(true)}
                onExploreWork={() => {
                  const el = document.getElementById('projects');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  else handleNavigate('projects');
                }}
                onOpenCredentials={() => handleNavigate('credentials')}
                onOpenCV={() => setIsCVOpen(true)}
              />
              <AboutSection
                onLearnMoreAbout={() => handleNavigate('about')}
                onExploreSimulations={() => handleNavigate('simulations')}
              />
              <ProjectsSection
                onSelectProject={(project) => setSelectedProject(project)}
                onExploreSimulations={() => handleNavigate('simulations')}
              />
            </motion.main>
          )}

          {currentSection === 'about' && (
            <motion.main
              key="about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <AboutView
                onBackToHome={() => handleNavigate('home')}
                onOpenContact={() => setIsContactOpen(true)}
                onOpenCV={() => setIsCVOpen(true)}
              />
            </motion.main>
          )}

          {currentSection === 'projects' && (
            <motion.main
              key="projects"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <CaseStudiesView
                onSelectProject={(project) => setSelectedProject(project)}
                onBackToHome={() => handleNavigate('home')}
              />
            </motion.main>
          )}

          {currentSection === 'simulations' && (
            <motion.main
              key="simulations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <InteractiveSimulations
                onBackToHome={() => handleNavigate('home')}
              />
            </motion.main>
          )}

          {currentSection === 'credentials' && (
            <motion.main
              key="credentials"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <CredentialsSection
                onBackToHome={() => handleNavigate('home')}
                onOpenCV={() => setIsCVOpen(true)}
                onSelectCredential={(cred) => setSelectedCredential(cred)}
              />
            </motion.main>
          )}
        </AnimatePresence>

        {/* Handcrafted Footer */}
        <Footer
          onBackToTop={scrollToTop}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenCV={() => setIsCVOpen(true)}
        />

        {/* In-Depth Case Study Modal */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContactClick={() => setIsContactOpen(true)}
        />

        {/* Verified Credential & Official Decree Inspector Modal */}
        <CredentialDetailModal
          credential={selectedCredential}
          onClose={() => setSelectedCredential(null)}
        />

        {/* Printable ATS Resume Modal */}
        <ATSResumeModal
          isOpen={isCVOpen}
          onClose={() => setIsCVOpen(false)}
        />

        {/* Tactile Paper Memo Contact Modal */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </div>
  );
}
