import React from 'react';
import Snowfall from 'react-snowfall';
import Navbar from './components/Navbar';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import skills from'./components/sections/skills'
function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <Snowfall
        color="white"
        snowflakeCount={200}
        radius={[0.5, 3.0]}
        speed={[0.5, 3.0]}
        wind={[-0.5, 2.0]}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
        }}
      />
      <Navbar />
      <main className="relative z-10">
        <Home />
        <About />
        <skills/>
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;