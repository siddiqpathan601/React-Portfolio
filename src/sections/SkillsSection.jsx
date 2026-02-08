import React from 'react';
import { motion } from 'framer-motion';
import { Section, SkillCard } from '../components';
import { portfolioData } from '../data/portfolio';
import { Book, Rocket } from 'lucide-react';

const MotionDiv = motion.div;

export const SkillsSection = () => {
  const { skills } = portfolioData;

  // Convert skills object to array for easier mapping
  const skillCategories = Object.keys(skills).map(key => ({
    key,
    title: skills[key].category,
    skills: skills[key].skills,
  }));

  return (
    <Section
      id="skills"
      title="Technical Proficiency"
      subtitle="A full-stack arsenal for building scalable, high-performance applications"
      className="relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl -z-10" />

      <div className="grid md:grid-cols-2 gap-6 relative z-10">
        {skillCategories.map((category, index) => (
          <MotionDiv
            key={category.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <SkillCard
              title={category.title}
              skills={category.skills}
            />
          </MotionDiv>
        ))}
      </div>

      {/* Additional Info / Learning Status */}
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16 glass-card p-8 rounded-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-50" />
        <h3 className="text-xl font-bold mb-6 text-white relative z-10">Continuous Evolution</h3>
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <p className="font-semibold text-white">Current Focus</p>
            </div>
            <p className="text-slate-400 text-sm">Deepening knowledge in Cloud Native Architecture and Microservices patterns</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Book className="w-5 h-5 text-accent" />
              <p className="font-semibold text-white">Reading</p>
            </div>
            <p className="text-slate-400 text-sm">"Designing Data-Intensive Applications" & Advanced Systems Design</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Rocket className="w-5 h-5 text-accent" />
              <p className="font-semibold text-white">Next Goal</p>
            </div>
            <p className="text-slate-400 text-sm">Contributing to major open-source infrastructure projects</p>
          </div>
        </div>
      </MotionDiv>
    </Section>
  );
};
