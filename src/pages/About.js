import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import profileImage from '../assets/images/Main.png';

const About = () => {
  // CUSTOMIZE: Update these skills to match your expertise
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Vue.js', 'TypeScript', 'Next.js']
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Python', 'Express', 'Django']
    },
    {
      category: 'Database',
      items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis']
    },
    {
      category: 'Tools & Others',
      items: ['Git', 'Docker', 'AWS', 'Figma']
    }
  ];

  // CUSTOMIZE: Update with your actual work experience
  const experience = [
    {
      company: '[Your Current Company]',
      position: '[Your Current Position]',
      period: '[Start Date] - Present',
      description: 'Brief description of your current role and main responsibilities.',
      achievements: [
        'Achievement or project you worked on',
        'Another significant accomplishment',
        'Third major contribution or result',
        'Any awards, recognitions, or metrics'
      ]
    },
    {
      company: '[Previous Company]',
      position: '[Previous Position]',
      period: '[Start Date] - [End Date]',
      description: 'Description of your previous role and key responsibilities.',
      achievements: [
        'Key project or initiative you led',
        'Problem you solved or process you improved',
        'Technology or skill you developed',
        'Team collaboration or leadership experience'
      ]
    },
    {
      company: '[Earlier Company]',
      position: '[Earlier Position]',
      period: '[Start Date] - [End Date]',
      description: 'Description of earlier role and what you learned.',
      achievements: [
        'First major project or responsibility',
        'Skills you developed in this role',
        'Contributions to team or company goals',
        'Any certifications or training completed'
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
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
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-200 rounded-full opacity-50 blur-xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-200 rounded-full opacity-50 blur-xl"></div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:pl-8"
            >
              {/* CUSTOMIZE: Replace with your name */}
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                <span className="gradient-text">[Your Name]</span>
              </h1>
              
              {/* CUSTOMIZE: Update with your professional summary */}
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                [Your Professional Title] with a passion for [your specialization] 
                and [your main focus area] that make a real impact.
              </p>
              
              {/* CUSTOMIZE: Update with your background and experience */}
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Based in [Your City, Your Country], with [X] years of experience in [your field], 
                I've helped [type of companies/clients] [what you've achieved], 
                always focusing on [your core values/approach].
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary">
                  See My Work
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Contact Me
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {/* CUSTOMIZE: Update these stats with your actual numbers */}
            {[
              { number: '[X]+', label: 'Years Experience' },
              { number: '[X]+', label: 'Projects Completed' },
              { number: '[X]+', label: 'Happy Clients' },
              { number: '[X]+', label: 'Technologies Mastered' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6"
              >
                <div className="text-2xl font-bold text-primary-600">{stat.number}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {/* CUSTOMIZE: Update with your skills description */}
              Here are the main technologies and tools I work with to bring ideas to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {skillGroup.category}
                </h3>
                <div className="space-y-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center text-gray-600"
                    >
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {/* CUSTOMIZE: Update with your experience summary */}
              My journey in [your field] and the impact I've made along the way.
            </p>
          </motion.div>

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-50 p-8 rounded-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {exp.position}
                    </h3>
                    <p className="text-primary-600 font-medium mb-2">{exp.company}</p>
                    <p className="text-gray-500">{exp.period}</p>
                  </div>
                  
                  <div className="lg:col-span-2">
                    <p className="text-gray-600 mb-4">{exp.description}</p>
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <div
                          key={achievementIndex}
                          className="flex items-start text-gray-600"
                        >
                          <div className="w-2 h-2 bg-accent-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              {/* CUSTOMIZE: Update with your call-to-action message */}
              Let's discuss your next project and see how I can help bring your ideas to life.
            </p>
            <Link to="/contact" className="btn-accent inline-block">
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;