import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import sadhaImg from '../../images/profile.png'; // ✅ Import your local image here

const Home = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-left z-10">
            <div className="mb-6">
              <h2 className="text-4xl font-bold text-white mb-2">Hi 👋</h2>
              <h1 className="text-5xl md:text-6xl font-extrabold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                  I'm SADHASIVAM PERICHI
                </span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
            </p>
            <div className="flex space-x-6 mb-8">
              <a href="https://github.com/smily-sadha" target="_blank" rel="noopener noreferrer" 
                className="text-gray-300 hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/sadhasivam-p-160449255/" target="_blank" rel="noopener noreferrer" 
                className="text-gray-300 hover:text-white transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="https://mail.google.com/mail/u/0" 
                className="text-gray-300 hover:text-white transition-colors">
                <Mail size={24} />
              </a>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors">
              Resume
            </button>
          </div>
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full animate-pulse" style={{ filter: 'blur(40px)' }}></div>
              <img
                src={sadhaImg} 
                alt="Sadhasivam Profile"
                className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
