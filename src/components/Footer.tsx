import { MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contato" className="bg-slate-900 text-slate-400 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative bg-white p-2 rounded-xl flex items-center justify-center">
                <img src="/logo.png" alt="R2 Soluções & Serviço" className="h-8 w-auto object-contain" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">R2 Soluções & Serviço</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              A sua assistência técnica de confiança. Consertamos geladeiras, máquinas de lavar, micro-ondas e ar condicionado com garantia e preço justo.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Links Úteis</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#inicio" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Empresa</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#avaliacoes" className="hover:text-white transition-colors">Avaliações</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Atendimento</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-500 shrink-0" />
                <div>
                  <p className="text-slate-300 font-medium">Seg a Sex:</p>
                  <p>08:00 - 18:00</p>
                  <p className="text-slate-300 font-medium mt-2">Sáb:</p>
                  <p>08:00 - 13:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <p>Atendimento a Domicílio<br/>Baixada Santista e região</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contato</h4>
            <div className="flex flex-col gap-4">
              <a 
                href="https://wa.me/5513982056516" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 p-3 rounded-lg border border-white/5 transition-colors group"
               >
                <div className="bg-green-600 p-2 rounded-md group-hover:bg-green-500 transition-colors">
                   <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Pronto para atender</p>
                  <p className="text-white font-bold tracking-wider text-sm">(13) 98205-6516</p>
                </div>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
          <p>© {new Date().getFullYear()} R2 Soluções & Serviços - Assistência Técnica Profissional Local</p>
        </div>
      </div>
    </footer>
  );
}
