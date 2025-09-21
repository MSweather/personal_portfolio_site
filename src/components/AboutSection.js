import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import profileImage from '../assets/images/Main.png';

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-50">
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
              {/* CUSTOMIZE: Replace with your professional headshot */}
              <img
                src={profileImage}
                alt="Professional headshot"
                className="w-full h-auto object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-200 rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-200 rounded-full opacity-50 blur-xl"></div>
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
              {/* CUSTOMIZE: Replace with your name */}
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                About <span className="gradient-text">[Your Name]</span>
              </h2>
              
              {/* CUSTOMIZE: Update with your professional background */}
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                I'm a [Your Professional Title] at [Your Company] with [X] years 
                of experience building [your specialization], [your expertise], and 
                [your focus area].
              </p>
              
              {/* CUSTOMIZE: Update with your location and experience details */}
              <p className="text-gray-600 mb-8 leading-relaxed">
                Based in [Your City, Your Country], I specialize in [your main skills] 
                and have a passion for [what drives you professionally]. 
                I love working on [type of projects] and helping [target audience] 
                achieve their goals through [your approach].
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {/* CUSTOMIZE: Update these stats with your actual numbers */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">[X]+</div>
                  <div className="text-sm text-gray-600">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">[X]+</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">[X]+</div>
                  <div className="text-sm text-gray-600">Clients</div>
                </div>
              </div>

              {/* Key Points */}
              <div className="space-y-4 mb-8">
                {/* CUSTOMIZE: Update these points with your key strengths/achievements */}
                {[
                  'Expert in [your main technology stack]',
                  '[Your certification or achievement]',
                  'Experience with [your specialization]',
                  '[Another key skill or achievement]'
                ].map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    className="flex items-center"
                  >
                    <div className="w-2 h-2 bg-accent-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">{point}</span>
                  </motion.div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/about" className="btn-primary">
                  Learn More
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Get In Touch
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;