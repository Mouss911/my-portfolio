import { Code } from 'lucide-react';

export default function About() {
  return (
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
  );
}
