export default function Contact({ formData, setFormData, handleSubmit }) {
  return (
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
  );
}
