import React, { useState, useRef, useEffect } from 'react';
/* eslint-disable-next-line no-unused-vars */
import { motion } from 'framer-motion';
import { Section, Input, Textarea, Button } from '../components';
import { portfolioData } from '../data/portfolio';
import { Github, Linkedin, Mail, Clock, CheckCircle } from 'lucide-react';

// Accessibility: focus the success message for screen readers when submitted


export const ContactSection = () => {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const successRef = useRef(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      // Move programmatic focus to the status region so screen readers announce it
      successRef.current.focus();
    }
  }, [submitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setLoading(false);

      // Reset submitted state after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      id="contact"
      title={contact.title}
      subtitle={contact.description}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-12"
      >
        {/* Contact Form */}
        <motion.div variants={itemVariants} className="glass-card p-8 rounded-xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex items-center justify-center text-center"
            >
              <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-accent mb-2">Message Sent!</h3>
                <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Name"
                placeholder="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Textarea
                label="Message"
                placeholder="Your message..."
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
              />
              <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </motion.div>

        {/* Social Links & Info */}
        <motion.div variants={itemVariants} className="space-y-8">
          {/* Direct Contact */}
          <div className="glass-card p-8 rounded-xl border border-accent/20">
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <div className="space-y-4">
              {contact.social.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-lg hover:bg-secondary transition-colors group"
                  aria-label={link.name}
                >
                  <span className="text-2xl group-hover:text-accent transition-colors">
                    {link.icon === 'github' && <Github className="w-6 h-6" aria-hidden="true" focusable="false" />}
                    {link.icon === 'linkedin' && <Linkedin className="w-6 h-6" aria-hidden="true" focusable="false" />}
                    {link.icon === 'email' && <Mail className="w-6 h-6" aria-hidden="true" focusable="false" />}
                  </span>
                  <div>
                    <p className="font-semibold text-white group-hover:text-accent transition-colors">
                      {link.name}
                    </p>
                    <p className="text-xs text-gray-500">Click to connect</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-xl border-l-4 border-accent"
          >
            <p className="text-sm text-gray-400 mb-3">Availability</p>
            <p className="text-lg font-semibold text-white mb-2">Open to Opportunities</p>
            <p className="text-gray-400">I'm actively looking for new projects and collaborations. Whether it's freelance work, contract projects, or full-time positions, let's talk!</p>
          </motion.div>

          {/* Response Time */}
          <div className="text-center">
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" aria-hidden="true" focusable="false" />
              <span>Typically respond within 24 hours</span>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
};
