import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-darker text-slate-200 selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
      
      <footer className="bg-darker py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Shirleen Murugi. All rights reserved.</p>
        <p className="mt-2">Built with React, Tailwind & Gemini AI.</p>
      </footer>

      <AIChat />
    </div>
  );
};

export default App;