import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { cn } from '../lib/utils';

export function FAQ() {
  const faqs = [
    {
      question: 'Vocês realizam conserto em casa?',
      answer: 'Sim! Nosso atendimento é 100% a domicílio. Você não precisa se preocupar em transportar sua geladeira ou máquina de lavar. Nós vamos até você.',
    },
    {
      question: 'Quais aparelhos vocês consertam?',
      answer: 'Somos especializados em conserto de Geladeiras (todas as marcas), Máquinas de Lavar Roupas, Lava e Seca, Micro-ondas e Ar Condicionado.',
    },
    {
      question: 'Atendem quais regiões?',
      answer: 'Atendemos em toda a Baixada Santista e região (DDD 13). Entre em contato no WhatsApp informando seu bairro para confirmarmos rapidamente.',
    },
    {
      question: 'Têm garantia o conserto?',
      answer: 'Sim, todos os nossos serviços possuem garantia técnica. Trabalhamos apenas com peças de qualidade e focamos em solucionar o problema de raiz.',
    },
    {
      question: 'Tem taxa de visita?',
      answer: 'Cobramos uma taxa simbólica de visitação para cobrir os custos de deslocamento, já que vamos até sua casa. Caso o orçamento seja aprovado, essa taxa geralmente é abatida do valor do serviço. Consulte no WhatsApp!',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-sm font-bold tracking-wider text-blue-700 uppercase mb-3">Tire Suas Dúvidas</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Perguntas Frequentes
            </h3>
          </FadeIn>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div 
                className={cn(
                  "border rounded-2xl transition-all duration-300",
                  openIndex === index ? "border-blue-200 bg-blue-50/50" : "border-slate-200 hover:border-slate-300 bg-white"
                )}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-slate-800"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-lg">{faq.question}</span>
                  <ChevronDown className={cn("w-5 h-5 text-blue-600 transition-transform duration-300", openIndex === index ? "rotate-180" : "")} />
                </button>
                <div 
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
