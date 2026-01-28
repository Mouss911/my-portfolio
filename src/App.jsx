import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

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
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "HTML/CSS"]
    },
    {
      categorie: "Backend",
      skills: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"]
    },
    {
      categorie: "Mobile & Autres",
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
      <Navbar 
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      <Hero 
        isVisible={isVisible}
        scrollToSection={scrollToSection}
      />
      <About />
      <Projects projets={projets} />
      <Skills competences={competences} />
      <Contact 
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
      />
      <Footer />
    </div>
  );
}