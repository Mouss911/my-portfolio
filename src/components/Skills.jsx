import { Code, Server, Smartphone } from 'lucide-react';

const iconMap = {
  Frontend: <Code className="w-8 h-8" />,
  Backend: <Server className="w-8 h-8" />,
  'Mobile & Autres': <Smartphone className="w-8 h-8" />
};

export default function Skills({ competences }) {
  return (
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
              <div className="text-purple-400 mb-4">{iconMap[comp.categorie] || comp.icon}</div>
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
  );
}
