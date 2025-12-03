import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-[128px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-[128px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <p className="text-secondary font-medium tracking-wider mb-4 animate-fade-in-up">HELLO, I'M SHIRLEEN MURUGI</p>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Transfoming <span className="gradient-text italic">Vision Into</span> <br />
          Code
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          I’m a Frontend Developer shaping the web with creativity, precision, and a user-first mindset. I thrive on bringing designs to life, simplifying complexity, and building interfaces that leave a lasting impression. Every project is an opportunity to innovate.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-indigo-600 transition-all hover:scale-105 shadow-lg shadow-indigo-500/25"
          >
            View My Work
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-transparent border border-slate-600 text-white rounded-full font-semibold hover:bg-white/5 transition-all hover:border-white"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;