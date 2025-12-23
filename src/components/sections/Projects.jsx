import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import APPLY from '../../images/APPLY.png'; // Local image for Project 2
import DL from '../../images/DL.png';
import BANK from '../../images/BANK.png';
import EX from '../../images/EX.png';
import power from '../../images/power.png';

const projects = [
  {
    title: 'Project 1',
    description: 'Stocks Available ',
    image: EX,
    github: 'https://github.com',
    demo: 'https://example.com',
    tags: ['EXCEL']
  },
  {
    title: 'Project 2',
    description: 'Sales Dashboard',
    image: power,
    github: 'https://github.com',
    demo: 'https://example.com',
    tags: ['PowerBI']
  },
  
  {
    title: 'Project 3',
    description: 'Plant Leaves Diseases Detection',
    image: DL,
    github: 'https://github.com',
    demo: 'https://example.com',
    tags: ['HTML', 'CSS', 'Machine Learning(CNN)']
  },
  {
    title: 'Project 4',
    description: 'Online Job Application',
    image: APPLY, // ✅ Changed to local image
    github: 'https://github.com',
    demo: 'https://example.com',
    tags: ['React', 'HTML', 'CSS','JavaScript','MongoDB']
  },
  {
    title: 'Project 5',
    description: 'Bank Application using OOPS concept',
    image: BANK,
    github: 'https://github.com',
    demo: 'https://example.com',
    tags: ['Java', 'SQL', ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-12">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-white"
                  >
                    <Github size={20} className="mr-1" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-white"
                  >
                    <ExternalLink size={20} className="mr-1" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
