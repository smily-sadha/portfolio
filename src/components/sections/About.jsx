import React from 'react';
import DA from '../../images/DA.png'; // <-- fixed path

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-12">About Me</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="aspect-w-3 aspect-h-4">
            <img
              src={DA}
              alt="Profile"
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
          <div>
            <ul className="list-disc list-inside text-lg text-gray-300 space-y-2 mb-6">
              <li>
                I'm a passionate full-stack developer with expertise in modern web technologies.
              </li>
              <li>
                I have a strong foundation in both front-end and back-end development, creating elegant solutions that solve real-world problems.
              </li>
              <li>
                I have hands-on experience in data analytics—transforming raw data into actionable insights through visualization, statistical analysis, and reporting.
              </li>
              <li>
                As a Machine Learning enthusiast, I build smart systems that learn from data and make intelligent predictions or decisions.
              </li>
            </ul>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'React', 'JavaScript', 'Node.js', 'HTML', 'CSS',
                  'Express.js', 'MongoDB', 'Python', 'Java', 'Data Structures'
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
