import { Star, MessageSquareQuote } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Testimonials() {
  const reviews = [
    {
      name: 'Solange Sertek',
      text: 'Minha geladeira simplesmente parou durante a madrugada. Nas "autorizadas" taxa de visita e atendimento tardio. Liguei para a R2 e pedi ajuda ao Sr Nei, que prontamente me socorreu. Diagnóstico preciso e MUITO honesto quanto aos valores. Recomendo! Ele também conserta micro-ondas, lavadoras e ar condicionado.',
    },
    {
      name: 'Duda Kamarad',
      text: 'Roberto foi excelente no atendimento que nos prestou! Já me alertou que o diagnóstico que outro técnico havia passado para a minha lava e seca estava errado e nos fez economizar R$600, além de resolver o problema de verdade. Sentimos muita confiança no seu trabalho. Sem dúvida recomendamos muito!',
    },
    {
      name: 'Veja Modas',
      text: 'Júnior um profissional perfeito com ética e um trabalho excelente, além de super educado eu super indico.',
    },
    {
      name: 'Quirino Francisco',
      text: 'Agendamento cumprido, serviço executado rapidamente inclusive com substituição de peças. Atesto o conhecimento técnico a seriedade e com preço honesto. Indico seu serviço sem nenhum receio.',
    },
    {
      name: 'Walter Antonio Ramos',
      text: 'Avaliação técnica do defeito apresentado correta, orçamento justo, reparo em tempo real, organizado e deixa o local limpo. Satisfeito pelo objetivo alcançado. Obrigado, recomendo!',
    },
    {
      name: 'Audry Elizabeth Santos',
      text: 'Nosso microondas parou de funcionar e busquei o serviço da R2. O Sr Roberto compareceu em casa sem demora, foi buscar a peça para conserto e realizou todo serviço prontamente. Achei o preço justo e atendimento excelente. O melhor de tudo foi a disponibilidade para atendimento residencial.',
    }
  ];

  return (
    <section id="avaliacoes" className="py-20 md:py-32 bg-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <div className="flex justify-center items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              O que dizem nossos clientes
            </h2>
            <p className="text-lg text-slate-600">
              A melhor prova de que fazemos um bom trabalho são as pessoas que atendemos todos os dias. 
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col relative text-left">
                <MessageSquareQuote className="absolute top-6 right-6 w-10 h-10 text-slate-100" />
                <div className="flex text-yellow-400 mb-2 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed mb-6 flex-grow z-10 relative">
                  "{review.text}"
                </p>
                <div className="mt-auto">
                  <p className="font-bold text-xs text-slate-800">— {review.name}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
