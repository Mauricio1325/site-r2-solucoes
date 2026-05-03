import { Clock, ShieldCheck, ThumbsUp, Wrench } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Features() {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Rapidez no Atendimento',
      description: 'Sabemos da urgência. Agendamos e cumprimos horários para que você não perca seu dia inteiro esperando.',
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'Diagnóstico Preciso',
      description: 'Chega de "achismos". Nossos técnicos vão direto ao ponto e não inventam defeitos para encarecer o orçamento.',
    },
    {
      icon: <ThumbsUp className="w-6 h-6" />,
      title: 'Preço Justo e Transparente',
      description: 'O valor cobrado é exatamente o necessário. Mostramos o problema e as soluções antes de qualquer serviço.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Garantia de Qualidade',
      description: 'Trabalho focado na durabilidade da peça. Serviço bem feito com garantia para você dormir tranquilo.',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden border-t border-slate-100">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -mx-20 -my-20 w-[40rem] h-[40rem] rounded-full bg-slate-100/50 blur-3xl pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1">
                    <FadeIn>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
                            Por que a R2 Soluções é a sua melhor escolha?
                        </h2>
                        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                            Nós entendemos que consertar um eletrodoméstico às vezes gera desconfiança. Mas estamos aqui para quebrar esse estigma, trabalhando com seriedade e respeito.
                        </p>
                        <a
                            href="https://wa.me/5513982056516"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex justify-center items-center bg-blue-700 text-white px-6 py-3 rounded-full font-bold text-sm transition-all shadow-md shadow-blue-700/20 hover:-translate-y-1"
                        >
                            Chamar no WhatsApp
                        </a>
                    </FadeIn>
                </div>
                
                <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <FadeIn key={index} delay={0.1 * index} className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
                            <div className="w-12 h-12 shrink-0 bg-blue-100 rounded flex items-center justify-center text-blue-700">
                                {feature.icon}
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
