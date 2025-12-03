import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Travel Africa',
    description: 'A comprehensive travel platform promoting tourism across Africa. Features immersive destination guides, booking capabilities, and rich cultural stories.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Maps API'],
    imageUrl: 'https://picsum.photos/seed/travel/800/600', // Placeholder
  },
  {
    id: '2',
    title: 'School Attendance Tracker',
    description: 'An efficient administrative system for schools to track student attendance, generate reports, and manage student data securely.',
    tags: ['Dashboard', 'Data Visualization', 'Full Stack'],
    imageUrl: 'https://picsum.photos/seed/school/800/600',
  },
  {
    id: '3',
    title: 'Personal Portfolio',
    description: 'This interactive portfolio website featuring an AI-powered assistant (Gemini), creative animations, and a modern dark aesthetic.',
    tags: ['Portfolio', 'AI', 'Gemini API', 'React'],
    imageUrl: 'https://picsum.photos/seed/portfolio/800/600',
  },
  {
    id: '4',
    title: 'Volleyball Club Website',
    description: 'A dynamic community website for a local volleyball club, handling event scheduling, member registrations, and match galleries.',
    tags: ['Community', 'Sports', 'Events'],
    imageUrl: 'https://picsum.photos/seed/volleyball/800/600',
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Selected Works</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="group relative bg-surface rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10"
            >
              <div className="aspect-w-16 aspect-h-9 overflow-hidden h-64 w-full">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent opacity-80"></div>
              </div>
              
              <div className="p-8 relative">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-700 text-indigo-300 border border-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>
                <button className="text-sm font-bold text-white uppercase tracking-wider border-b border-primary pb-1 hover:text-primary transition-colors">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;