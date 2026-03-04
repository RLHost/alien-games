import { Instagram, Facebook, Gamepad2, ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#030304] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Gamepad2 className="w-8 h-8 text-alien-green" />
              <span className="font-display font-bold text-2xl tracking-wider text-white">
                ALIEN<span className="text-alien-green">GAMES</span>
              </span>
            </div>
            <p className="text-gray-500 mb-6">
              Especializada em tudo para GAMERS. Consoles, Jogos, Acessórios, Assistência Técnica e Mundo GEEK.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/aliengamesss/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-alien-green hover:border-alien-green transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/aliengames/?locale=pt_BR" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-alien-green hover:border-alien-green transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.ifood.com.br/delivery/cotia-sp/alien-games-centro-caucaia-do-alto/04dd4efd-5894-465f-bb60-828649ab9050" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-alien-green hover:border-alien-green transition-all">
                <ShoppingBag className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-lg uppercase tracking-wider mb-6 text-white">Links Rápidos</h4>
            <ul className="space-y-4">
              <li>
                <a href="#home" className="text-gray-500 hover:text-alien-green transition-colors uppercase text-sm tracking-wide">Início</a>
              </li>
              <li>
                <a href="#services" className="text-gray-500 hover:text-alien-green transition-colors uppercase text-sm tracking-wide">Serviços</a>
              </li>
              <li>
                <a href="#about" className="text-gray-500 hover:text-alien-green transition-colors uppercase text-sm tracking-wide">Nossas Lojas</a>
              </li>
              <li>
                <a href="https://www.ifood.com.br/delivery/cotia-sp/alien-games-centro-caucaia-do-alto/04dd4efd-5894-465f-bb60-828649ab9050" target="_blank" rel="noopener noreferrer" className="text-alien-green hover:text-white transition-colors uppercase text-sm tracking-wide font-bold">
                  Pedir no iFood
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-display font-bold text-lg uppercase tracking-wider mb-6 text-white">Atendimento</h4>
            <p className="text-gray-500 text-sm mb-4">
              Pronto para elevar seu setup? Fale com nossa equipe agora mesmo.
            </p>
            <a 
              href="https://wa.me/5511999999999" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white/5 border border-white/10 text-white px-6 py-3 rounded-sm font-bold hover:bg-alien-green hover:text-black hover:border-alien-green transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Alien Games. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-sm flex items-center gap-1">
            Desenvolvido para <span className="text-alien-green font-bold">Gamers</span>
          </p>
        </div>
      </div>
    </footer>
  );
}