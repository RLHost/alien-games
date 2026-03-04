import { motion } from 'framer-motion';
import { ChevronRight, ShoppingBag } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1920&q=80" 
          alt="Gaming Setup" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-alien-dark via-alien-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-alien-dark via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 mb-6 border border-alien-green/30 bg-alien-green/10 text-alien-green text-sm font-bold tracking-widest uppercase rounded-sm">
              A Sua Jornada Épica Começa Aqui
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              ELEVE SUA <span className="text-alien-green text-glow">GAMEPLAY</span> <br/> AO NÍVEL MÁXIMO
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
              Cansado de jogar com lag, controles com drift ou não encontrar aquele colecionável raro? 
              Nós temos a solução. Consoles de última geração, assistência técnica especializada e o maior acervo Geek de Caucaia do Alto.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="https://wa.me/5511999999999"
              className="group flex items-center justify-center gap-2 bg-alien-green text-black px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Garantir Meu Setup
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://www.ifood.com.br/delivery/cotia-sp/alien-games-centro-caucaia-do-alto/04dd4efd-5894-465f-bb60-828649ab9050"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 glass-panel px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:border-alien-green hover:text-alien-green transition-all duration-300"
            >
              <ShoppingBag className="w-5 h-5" />
              Pedir no iFood
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}