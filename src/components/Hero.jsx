import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import moi from '../assets/moussa.jpg';

export default function Hero({ isVisible, scrollToSection }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-4">
      <div className={`text-center max-w-4xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-8 animate-bounce">
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-5xl font-bold">
            {/* MD */}
            <img src={moi} alt="Moussa DIATTA" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent animate-pulse">
          Moussa DIATTA
        </h1>
        <p className="text-2xl md:text-3xl text-purple-300 mb-8">
          Développeur Web Full Stack
        </p>
        <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
          Passionné par la création d'expériences web modernes et performantes. 
          Je transforme vos idées en applications web innovantes.
        </p>
        <div className="flex justify-center space-x-6">
          <a 
            href="https://github.com/Mouss911" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110"
            aria-label="GitHub"
          >
            <Github className="w-8 h-8" />
          </a>
          <a 
            href="https://www.linkedin.com/in/moussa-diatta-468249182/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-8 h-8" />
          </a>
          <a 
            href="mailto:diattamoussa010@gmail.com" 
            className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110"
            aria-label="Email"
          >
            <Mail className="w-8 h-8" />
          </a>
        </div>
        <button
          onClick={() => scrollToSection('contact')}
          className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
        >
          Me Contacter <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
