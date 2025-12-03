import React from 'react';
import { GithubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-surface to-darker rounded-3xl p-8 md:p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary opacity-10 rounded-full blur-3xl"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                Let's work <br /><span className="gradient-text">together.</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Have a project in mind? I'm always looking for new opportunities to create amazing digital products. Feel free to reach out.
              </p>
              
              <div className="space-y-6">
                 <a href="mailto:murugishirleen94@gmail.com" className="flex items-center space-x-4 text-white hover:text-primary transition-colors group p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-slate-700">
                  <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <MailIcon className="w-6 h-6" />
                  </div>
                  <span className="text-lg">murugishirleen94@gmail.com</span>
                </a>
                
                <a href="tel:0114840420" className="flex items-center space-x-4 text-white hover:text-primary transition-colors group p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-slate-700">
                   <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <PhoneIcon className="w-6 h-6" />
                  </div>
                  <span className="text-lg">0114840420</span>
                </a>

                 <a href="https://github.com/murugishirleen-dotcom" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-white hover:text-primary transition-colors group p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-slate-700">
                   <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <GithubIcon className="w-6 h-6" />
                  </div>
                  <span className="text-lg">github.com/murugishirleen-dotcom</span>
                </a>

                <a href="https://linkedin.com/in/shirleen-murugi" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-white hover:text-primary transition-colors group p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-slate-700">
                   <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <LinkedInIcon className="w-6 h-6" />
                  </div>
                  <span className="text-lg">Shirleen Murugi</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-700">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                        <input type="text" className="w-full bg-dark border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                        <input type="email" className="w-full bg-dark border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                        <textarea rows={4} className="w-full bg-dark border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg">
                        Send Message
                    </button>
                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;