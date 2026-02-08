import React from 'react';
/* eslint-disable-next-line no-unused-vars */
import { motion, useReducedMotion } from 'framer-motion';
import { Section, Button } from '../components';
import { portfolioData } from '../data/portfolio';
import { MapPin, Lightbulb, Code, Github, Linkedin, Mail, Dot } from 'lucide-react';

export const HeroSection = ({ onProjectsClick }) => {
  const { hero, contact } = portfolioData;

  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
        delayChildren: reduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Video */}
      <video
        className="hero-video pointer-events-none"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/back-clip.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for Better Text Readability */}
      <div className="hero-overlay" />

      {/* Availability Badge (top-right) */}
      <div className="absolute right-6 top-6 z-20 hidden sm:flex items-center gap-3 bg-white/6 backdrop-blur-md px-3 py-2 rounded-full border border-white/10">
        <Dot className="w-3 h-3 text-green-400" aria-hidden="true" focusable="false" />
        <span className="text-sm text-slate-100">Available for opportunities</span>
      </div>

      {/* Content Container */}
      <div className="hero-content">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Small Badge */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <span className="inline-flex items-center gap-3 text-xs uppercase bg-white/5 text-slate-200 px-3 py-1 rounded-full tracking-wide">
                <strong className="font-semibold">{hero.title}</strong>
                <span className="text-slate-400">•</span>
                <span className="text-slate-300">{hero.experience}</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
              I build scalable, production-ready web applications that solve real business problems.
            </motion.h1>

            {/* Name (not primary) & Sub-headline */}
            <motion.div variants={itemVariants} className="space-y-2 max-w-2xl mx-auto">
              <p className="text-sm text-slate-300">{hero.name} — Full-stack engineer focused on reliability & performance</p>
              <p className="text-lg text-slate-200 hero-description">Clean code, performance-focused, and pragmatic delivery of real-world apps.</p>
            </motion.div>

            {/* Bullets (icon + brief text) */}
            <motion.div variants={itemVariants} className="mt-4 flex flex-col sm:flex-row gap-4 justify-center items-start sm:items-center text-left sm:text-center">
              <div className="flex items-center gap-3 text-slate-200">
                <MapPin className="w-5 h-5 text-cyan-300" aria-hidden="true" focusable="false" />
                <span className="text-sm text-slate-300">India-based • Remote-friendly</span>
              </div>

              <div className="flex items-center gap-3 text-slate-200">
                <Lightbulb className="w-5 h-5 text-amber-300" aria-hidden="true" focusable="false" />
                <span className="text-sm text-slate-300">Focus: maintainable, testable, high-performance code</span>
              </div>

              <div className="flex items-center gap-3 text-slate-200">
                <Code className="w-5 h-5 text-violet-300" aria-hidden="true" focusable="false" />
                <span className="text-sm text-slate-300">Stack: React, Node.js, PostgreSQL</span>
              </div>
            </motion.div>

            {/* CTA Buttons + Quick Links */}
            <motion.div variants={itemVariants} className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="primary"
                onClick={onProjectsClick}
                className="text-lg px-8 py-4"
                aria-label="View Projects"
              >
                View Projects
              </Button>

              <a
                href="/resume.pdf"
                download
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center"
                aria-label="Download Resume"
              >
                Download Resume
              </a> 

              {/* Quick social links */}
              <div className="flex items-center gap-3 ml-0 sm:ml-4">
                {contact?.social?.map((s) => {
                  const key = s.name.toLowerCase();
                  const common = 'glass-icon-button w-10 h-10 flex items-center justify-center';
                  if (key.includes('github')) {
                    return (
                      <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label="GitHub" className={`${common} hover:scale-105`}>
                        <Github className="w-5 h-5" aria-hidden="true" focusable="false" />
                      </a>
                    );
                  }
                  if (key.includes('linkedin')) {
                    return (
                      <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${common} hover:scale-105`}>
                        <Linkedin className="w-5 h-5" aria-hidden="true" focusable="false" />
                      </a>
                    );
                  }
                  if (key.includes('email')) {
                    return (
                      <a key={s.name} href={s.url} aria-label="Email" className={`${common} hover:scale-105`}>
                        <Mail className="w-5 h-5" aria-hidden="true" focusable="false" />
                      </a>
                    );
                  }

                  return null;
                })}
              </div>
            </motion.div>

            {/* Scroll Indicator (subtle) */}
            <motion.div
              variants={itemVariants}
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity }}
              className="pt-10 hero-scroll-hint"
            >
              <p className="text-sm text-slate-300">Scroll to explore</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
