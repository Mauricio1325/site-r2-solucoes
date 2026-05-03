import { ArrowRight, Star, ShieldCheck } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-slate-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-6 w-fit">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span>AVALIAÇÃO MÁXIMA NO GOOGLE <span className="text-yellow-500">★★★★★</span></span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight text-balance">
                Assistência Técnica Especializada em <br className="hidden md:block"/> <span className="text-blue-700 underline decoration-blue-200 underline-offset-8">Eletrodomésticos</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Conserto rápido, honesto e com preço justo de geladeiras, máquinas de lavar, micro-ondas e ar condicionado. Atendimento a domicílio na Baixada Santista e região.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5513982056516"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-green-200 hover:shadow-xl hover:-translate-y-1"
                >
                  Agendar Visita Agora
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#servicos"
                  className="inline-flex justify-center items-center gap-2 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-slate-50 shadow-sm"
                >
                  Ver Serviços
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.5} className="mt-10 flex items-center gap-6 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <span>Serviço com Garantia</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Técnicos Disponíveis</span>
              </div>
            </FadeIn>
          </div>

          {/* Image side */}
          <FadeIn delay={0.3} direction="left" className="relative lg:ml-auto w-full max-w-lg">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white aspect-[4/3] flex items-center justify-center p-8">
                {/* Here we ideally place an image of a professional technician, but since we only have the logo images, 
                    we will use the main logo prominently, or a composition. The user requested to use "logo-inteiro.png" to illustrate. */}
                <img 
                  src="/logo-inteiro.png" 
                  alt="R2 Soluções Assistência de Geladeiras e Máquinas de Lavar" 
                  className="w-full h-full object-contain mix-blend-multiply"
                />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center text-blue-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800 transition-colors">Diagnóstico</p>
                <p className="text-xs text-slate-500">Transparente</p>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
