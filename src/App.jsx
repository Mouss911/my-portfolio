import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Server, Smartphone, ArrowRight } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projets = [
    {
      titre: "E-Commerce Platform",
      description: "Plateforme e-commerce complète avec panier, paiement et gestion des produits",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      titre: "Application de Gestion",
      description: "Dashboard interactif pour la gestion de projets et d'équipes",
      technologies: ["React", "TypeScript", "Firebase", "Tailwind"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      titre: "Blog Personnel",
      description: "Blog moderne avec système de commentaires et authentification",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop",
      github: "#",
      demo: "#"
    }
  ];

  const competences = [
    {
      categorie: "Frontend",
      icon: <Code className="w-8 h-8" />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "HTML/CSS"]
    },
    {
      categorie: "Backend",
      icon: <Server className="w-8 h-8" />,
      skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"]
    },
    {
      categorie: "Mobile & Autres",
      icon: <Smartphone className="w-8 h-8" />,
      skills: ["React Native", "Git", "Docker", "AWS", "REST API", "GraphQL"]
    }
  ];

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      alert('Message envoyé avec succès !');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Veuillez remplir tous les champs');
    }
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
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

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className={`text-center max-w-4xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8 animate-bounce">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-5xl font-bold">
              MD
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
            <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110">
              <Github className="w-8 h-8" />
            </a>
            <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110">
              <Linkedin className="w-8 h-8" />
            </a>
            <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors transform hover:scale-110">
              <Mail className="w-8 h-8" />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('contact')}
            className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 inline-flex items-center gap-2"
          >
            Me Contacter <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* À Propos */}
      <section id="apropos" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            À Propos
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Bonjour ! Je suis Moussa DIATTA, un développeur web passionné basé au Sénégal. 
                Avec plusieurs années d'expérience dans le développement web, je me spécialise 
                dans la création d'applications modernes et performantes.
              </p>
              <p className="text-lg leading-relaxed">
                Mon expertise couvre l'ensemble du stack de développement, du frontend avec React 
                et Next.js au backend avec Node.js et Python. J'aime relever de nouveaux défis 
                et apprendre constamment de nouvelles technologies.
              </p>
              <p className="text-lg leading-relaxed">
                Quand je ne code pas, j'aime partager mes connaissances avec la communauté des 
                développeurs et contribuer à des projets open source.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg backdrop-blur-sm border border-purple-500/30 flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-24 h-24 mx-auto mb-4 text-purple-400" />
                  <p className="text-2xl font-semibold">Développeur Passionné</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Mes Projets
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projets.map((projet, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-lg overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/20 transform hover:-translate-y-2 duration-300"
              >
                <img
                  src={projet.image}
                  alt={projet.titre}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-purple-300">{projet.titre}</h3>
                  <p className="text-gray-400 mb-4">{projet.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {projet.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={projet.github}
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      <Github className="w-5 h-5" />
                      Code
                    </a>
                    <a
                      href={projet.demo}
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="competences" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Compétences
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {competences.map((comp, index) => (
              <div
                key={index}
                className="bg-slate-800/50 p-8 rounded-lg border border-purple-500/20 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/20 transform hover:scale-105 duration-300"
              >
                <div className="text-purple-400 mb-4">{comp.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-300">{comp.categorie}</h3>
                <ul className="space-y-2">
                  {comp.skills.map((skill, i) => (
                    <li key={i} className="text-gray-300 flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Me Contacter
          </h2>
          <div className="bg-slate-800/50 p-8 rounded-lg border border-purple-500/20">
            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Nom</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white transition-colors"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="5"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 text-white transition-colors resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </div>
              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
              >
                Envoyer le Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-purple-500/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2026 Moussa DIATTA. Tous droits réservés.</p>
          <p className="mt-2">Développé avec React et Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}