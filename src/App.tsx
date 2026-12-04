/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { Scene3DBackground } from './components/Scene3DBackground';
import { SkillsSection } from './components/SkillsSection';
import type { PortfolioProject } from './data/portfolio';
import { generateStandalonePortfolioHtml } from './lib/exportPortfolioHtml';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [exportConfirmed, setExportConfirmed] = useState(false);

  const handleExportHtml = useCallback(() => {
    const html = generateStandalonePortfolioHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'dipendra-nath-das-portfolio.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

    setExportConfirmed(true);
    window.setTimeout(() => setExportConfirmed(false), 2600);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100">
      <Scene3DBackground />

      <Navbar onExportHtml={handleExportHtml} exportConfirmed={exportConfirmed} />

      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection onExportHtml={handleExportHtml} exportConfirmed={exportConfirmed} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
