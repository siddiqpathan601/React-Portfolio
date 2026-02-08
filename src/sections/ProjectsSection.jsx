import React from 'react';
import { Section, ProjectCard } from '../components';
import { portfolioData } from '../data/portfolio';

export const ProjectsSection = () => {
  const { projects } = portfolioData;

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Real-world applications showcasing full-stack development expertise"
    >
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Project Stats */}
      <div className="mt-16 glass-card p-8 rounded-xl grid md:grid-cols-3 gap-8 text-center border border-accent/20">
        <div>
          <p className="text-3xl font-bold text-accent mb-2">4+</p>
          <p className="text-gray-400">Production Projects</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-accent mb-2">100%</p>
          <p className="text-gray-400">Code Quality Focus</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-accent mb-2">∞</p>
          <p className="text-gray-400">Problem-Solving Mindset</p>
        </div>
      </div>
    </Section>
  );
};
