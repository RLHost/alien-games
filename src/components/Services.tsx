import { motion } from 'framer-motion';
import { MonitorPlay, Wrench, Ghost, Gamepad2 } from 'lucide-react';

const services = [
  {
    icon: MonitorPlay,
    title: 'Consoles & Jogos',
    desc: 'Última geração ou clássicos eternos. Temos o hardware e os títulos que você precisa para não parar de jogar.',
    delay: 0.1
  },
  {
    icon: Wrench,
    title: 'Assistência Técnica',
    desc: 'Console deu tela azul? Controle com drift? Nossos especialistas ressuscitam seu equipamento com garantia.',
    delay: 0.2
  },
  {
    icon: Ghost,
    title: 'Mundo Geek',
    desc: 'Action figures, colecionáveis e itens exclusivos para decorar seu setup e mostrar sua paixão.',
    delay: 0.3
  },
  {
    icon: Gamepad2,
    title: 'Acessórios Pro',
    desc: 'Headsets, controles customizados e tudo que você precisa para ter a vantagem competitiva.',
    delay: 0.4
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-alien-dark relative">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-alien-green/50 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[2px] bg-alien-green box-glow"></div>

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 uppercase">
            Seu Arsenal Completo <br/> <span className="text-alien-green">Em Um Só Lugar</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Sua performance está sendo limitada por equipamentos ruins? 
            Nós fornecemos a tecnologia e o suporte para você dominar qualquer partida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: service.delay }}
              className="glass-panel p-8 group hover:border-alien-green/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-alien-green/5 rounded-full blur-3xl group-hover:bg-alien-green/10 transition-colors"></div>
              <service.icon className="w-12 h-12 text-alien-green mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-display font-bold mb-4 uppercase tracking-wide">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}