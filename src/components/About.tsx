import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#050506] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 p-2 border border-white/10 bg-alien-gray/50">
              <img 
                src="https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&w=800&q=80" 
                alt="Colecionáveis e Mundo Geek"
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative block */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-alien-green/30 z-0"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 uppercase leading-tight">
              A Base de Operações <br/> dos <span className="text-alien-green">Verdadeiros Gamers</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              A Alien Games não é apenas uma loja. É o ponto de encontro para quem respira videogame. 
              Com duas unidades estratégicas em Caucaia do Alto, oferecemos um atendimento de gamer para gamer.
              Seja para comprar seu primeiro console ou consertar o seu parceiro de batalhas de longa data, estamos aqui.
            </p>

            <div className="space-y-6">
              <div className="glass-panel p-6 flex items-start gap-4 border-l-4 border-l-alien-green">
                <MapPin className="w-6 h-6 text-alien-green shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Loja 1 - Matriz</h4>
                  <p className="text-gray-400 text-sm">
                    Av. Inocêncio Píres de Oliveira, 318<br/>
                    Caucaia do Alto, Cotia - SP, 06725-105
                  </p>
                </div>
              </div>

              <div className="glass-panel p-6 flex items-start gap-4 border-l-4 border-l-alien-green">
                <MapPin className="w-6 h-6 text-alien-green shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Loja 2 - Galeria Safra</h4>
                  <p className="text-gray-400 text-sm">
                    Av. Inocêncio Píres de Oliveira 50, Loja 14<br/>
                    Caucaia do Alto, Cotia - SP, 06725-105
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}