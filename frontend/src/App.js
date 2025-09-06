import React from 'react';
import './styles/globals.css';
import Header from './components/Header';
import Hero from './components/Hero';

// Grid Background Component
const GridBackground = () => (
  <div className="grid-background" />
);

function App() {
  return (
    <div className="App">
      <GridBackground />
      <Header />
      <main>
        <Hero />
        {/* Placeholder sections for now */}
        <section id="about" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">About</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
        
        <section id="experience" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">Experience</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
        
        <section id="skills" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">Skills</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
        
        <section id="projects" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">Projects</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
        
        <section id="achievements" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">Achievements</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
        
        <section id="contact" className="min-h-screen flex items-center justify-center">
          <div className="container">
            <div className="text-center">
              <h2 className="title-big mb-8">Contact</h2>
              <p className="text-body max-w-3xl mx-auto">Coming soon...</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;