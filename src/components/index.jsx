import React from 'react';
/* eslint-disable-next-line no-unused-vars */
import { motion, useReducedMotion } from 'framer-motion';

// Reusable Section Wrapper Component
export const Section = ({ id, title, subtitle, children, className = '' }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section id={id} className={`relative py-20 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        {/* Content */}
        {children}
      </div>
    </section>
  );
};

// Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent';
  const variants = {
    primary: 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40',
    secondary: 'border-2 border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40',
    ghost: 'text-purple-400 hover:bg-purple-400/10 hover:text-purple-300',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

// Skill Card Component
export const SkillCard = ({ title, skills }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="glass-effect p-8 rounded-xl hover:border-accent transition-all duration-300 hover:shadow-lg"
    >
      <h3 className="text-xl font-bold mb-6 text-accent">{title}</h3>
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">{skill}</span>
              <span className="text-xs text-gray-400">Expert</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                transition={{ duration: 1, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="h-full bg-gradient-to-r from-accent to-purple-600"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Project Card Component
export const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="glass-effect rounded-xl overflow-hidden hover:border-accent transition-all duration-300 group"
    >
      {/* Header */}
      <div className="p-8 border-b border-gray-700 group-hover:border-accent transition-colors">
        <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 mb-4">{project.description}</p>

        {/* Problem & Solution */}
        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm font-semibold text-accent mb-1">Problem</p>
            <p className="text-sm text-gray-300">{project.problem}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-accent mb-1">Solution</p>
            <p className="text-sm text-gray-300">{project.solution}</p>
          </div>
        </div>
      </div>

      {/* Tech Stack & Highlights */}
      <div className="p-8 space-y-4">
        <div>
          <p className="text-sm font-semibold text-accent mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-accent border border-accent/30 hover:border-accent transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-accent mb-3">Key Highlights</p>
          <ul className="space-y-2">
            {project.highlights.map((highlight, index) => (
              <li key={index} className="text-sm text-gray-300 flex items-start">
                <span className="text-accent mr-3">▸</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Links */}
      <div className="px-8 pb-8 flex gap-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 rounded-lg text-center text-sm font-semibold bg-accent hover:bg-blue-600 text-white transition-colors duration-300"
        >
          View GitHub
        </a>
        {project.live !== '#' && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 rounded-lg text-center text-sm font-semibold border-2 border-accent text-accent hover:bg-accent hover:text-white transition-colors duration-300"
          >
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
};

// Input Component
export const Input = ({ label, type = 'text', placeholder, value, onChange, className = '', ...props }) => {
  const generatedId = React.useId();
  const inputId = props.id || generatedId;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 rounded-lg bg-secondary border border-gray-700 focus:border-accent focus:outline-none text-white placeholder-gray-500 transition-colors duration-300 ${className}`}
        {...props}
      />
    </div>
  );
};

// Textarea Component
export const Textarea = ({ label, placeholder, value, onChange, rows = 5, className = '', ...props }) => {
  const generatedId = React.useId();
  const textareaId = props.id || generatedId;

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        className={`w-full px-4 py-3 rounded-lg bg-secondary border border-gray-700 focus:border-accent focus:outline-none text-white placeholder-gray-500 transition-colors duration-300 resize-none ${className}`}
        {...props}
      />
    </div>
  );
};
