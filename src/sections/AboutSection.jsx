import React from 'react';
/* eslint-disable-next-line no-unused-vars */
import { motion } from 'framer-motion';
import { Section } from '../components';
import { portfolioData } from '../data/portfolio';

export const AboutSection = () => {
  const { about } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Section
      id="about"
      title="About Me"
      subtitle="2+ Years of Full-Stack Development Experience"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        {/* Left Content */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Intro */}
          <div className="glass-card p-8 rounded-xl border border-accent/20 hover:border-accent transition-colors">
            <p className="text-lg text-gray-300 leading-relaxed">
              {about.intro}
            </p>
          </div>

          {/* Key Points */}
          <div className="space-y-3">
            {about.details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <span className="text-accent text-xl flex-shrink-0">✓</span>
                <p className="text-gray-400">{detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
          {/* Stat Cards */}
          {[
            { number: '2+', label: 'Years Experience' },
            { number: '10+', label: 'Projects Built' },
            { number: '100%', label: 'Commitment' },
            { number: '∞', label: 'Always Learning' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-xl text-center border border-accent/20 hover:border-accent transition-colors group"
            >
              <p className="text-3xl font-bold text-accent group-hover:text-blue-400 transition-colors">
                {stat.number}
              </p>
              <p className="text-sm text-gray-400 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-16 glass-card p-8 rounded-xl border-l-4 border-accent"
      >
        <h3 className="text-xl font-bold mb-4 text-accent">My Engineering Philosophy</h3>
        <p className="text-gray-300 leading-relaxed">
          I believe in writing code that's not just correct, but maintainable, scalable, and built with production thinking. Every line of code should handle edge cases, consider failure scenarios, and reflect real-world complexity. I focus on understanding the "why" behind each feature, from HTTP fundamentals to system design, ensuring I build solutions that solve actual problems.
        </p>
      </motion.div>
    </Section>
  );
};
