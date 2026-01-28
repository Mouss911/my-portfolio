import { Menu, X } from 'lucide-react';

export default function Navbar({ isMenuOpen, setIsMenuOpen, activeSection, scrollToSection }) {
  return (
    <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            MD
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['home', 'apropos', 'projets', 'competences', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize hover:text-purple-400 transition-colors ${
                  activeSection === section ? 'text-purple-400' : ''
                }`}
              >
                {section === 'apropos' ? 'À Propos' : section === 'competences' ? 'Compétences' : section}
              </button>
            ))}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-purple-500/20">
          {['home', 'apropos', 'projets', 'competences', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="block w-full text-left px-4 py-3 hover:bg-purple-500/10 capitalize"
            >
              {section === 'apropos' ? 'À Propos' : section === 'competences' ? 'Compétences' : section}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
