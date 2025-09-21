import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import workImage from '../assets/images/work_with_me.png';

const WorkWithMe = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* CUSTOMIZE: Replace with your work/collaboration image */}
              <img
                src={workImage}
                alt="Professional collaboration"
                className="w-full h-auto object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-200 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-200 rounded-full opacity-50 blur-xl"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Let's Work <span className="gradient-text">Together</span>
              </h2>
              
              {/* CUSTOMIZE: Update with your collaboration approach */}
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With expertise in [your main skills], I bring 
                comprehensive experience in [your specialization] and [your focus area] using 
                [your preferred tools/methods].
              </p>

              {/* Skills/Technologies */}
              <div className="flex flex-wrap gap-2 mb-8">
                {/* CUSTOMIZE: Update with your actual skills/technologies */}
                {['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'Git', 'Figma'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* What I Offer */}
              <div className="space-y-4 mb-8">
                {/* CUSTOMIZE: Update with what you offer to clients/collaborators */}
                {[
                  'Full-stack web development',
                  'UI/UX design and prototyping',
                  'Performance optimization',
                  'Ongoing support and maintenance'
                ].map((offer, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="flex items-center"
                  >
                    <div className="w-6 h-6 bg-accent-100 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-4 h-4 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{offer}</span>
                  </motion.div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary">
                  Start a Project
                </Link>
                <Link to="/about" className="btn-secondary">
                  View My Work
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkWithMe;