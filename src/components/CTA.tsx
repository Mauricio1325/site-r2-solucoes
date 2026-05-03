import { Phone, ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-blue-600/30 blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-[1.1] mb-6">
            Precisando de um técnico agora?
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
            Não deixe sua rotina parar por causa de um eletrodoméstico quebrado. Chame quem entende do assunto.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://wa.me/5513982056516"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-sm transition-all shadow-lg shadow-green-200/50 hover:-translate-y-1"
            >
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span>Solicitar Orçamento no WhatsApp</span>
            </a>
            <div className="flex items-center gap-3 text-slate-300 bg-slate-800 p-4 rounded-full border border-slate-700">
              <span className="hidden sm:inline text-sm font-medium">Ou ligue:</span>
              <a href="tel:+5513982056516" className="font-bold text-white hover:text-blue-400 text-base transition-colors">(13) 98205-6516</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
