import { CheckCircle2 } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function About() {
  const checkItems = [
    'Profissionais experientes e atualizados.',
    'Cobramos um valor justo e acordado antes de iniciar.',
    'Atendimento no conforto da sua casa.',
    'Trabalhamos com peças de qualidade.',
  ];

  return (
    <section id="sobre" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div>
            <FadeIn>
              <h2 className="text-sm font-bold tracking-wider text-blue-700 uppercase mb-3">Sobre a Empresa</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 text-balance">
                Sua tranquilidade é nossa prioridade.
              </h3>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-4 text-lg text-slate-600 mb-8">
                <p>
                  A <strong>R2 Soluções & Serviços</strong> nasceu com um propósito claro: mudar a percepção de que assistência técnica é um problema. Nós sabemos como é frustrante quando a geladeira para ou a máquina de lavar apresenta defeito.
                </p>
                <p>
                  Por isso, focamos em um atendimento ágil, diagnóstico 100% transparente e execução limpa e organizada. Quando você chama a R2, você não está apenas consertando um aparelho, está contratando paz de espírito.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <ul className="space-y-4 mb-8">
                {checkItems.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

          </div>

          <FadeIn direction="left" className="flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] bg-slate-100 flex items-center justify-center border border-slate-200">
               <img 
                  src="/tecnico.png" 
                  alt="Técnico R2 Soluções" 
                  className="w-full h-full object-cover"
                />
            </div>
            {/* Visual placeholder for a real photo, conveying trust */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Técnicos de Confiança</h3>
                <p className="text-slate-600">Não deixe seus equipamentos nas mãos de curiosos. Nossa equipe trata sua casa com respeito e seu aparelho com a técnica correta.</p>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
