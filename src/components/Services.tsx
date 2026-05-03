import { Settings, Droplets, ThermometerSnowflake, Microwave } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Services() {
  const services = [
    {
      id: 1,
      title: 'Geladeiras / Refrigeradores',
      description: 'Conserto de geladeiras frost free, duplex, side by side. Trocamos motor, resolvemos vazamentos de gás e problemas elétricos.',
      icon: <ThermometerSnowflake className="w-8 h-8 text-blue-600" />,
    },
    {
      id: 2,
      title: 'Máquinas de Lavar',
      description: 'Manutenção em lavadoras e lava e seca de todas as marcas. Troca de placa, bomba, rolamento e higienização especializada.',
      icon: <Droplets className="w-8 h-8 text-blue-600" />,
    },
    {
      id: 3,
      title: 'Micro-ondas',
      description: 'Conserto rápido para quando seu micro-ondas não esquenta, faz barulho estranho ou apresenta painel travado.',
      icon: <Microwave className="w-8 h-8 text-blue-600" />,
    },
    {
      id: 4,
      title: 'Ar Condicionado',
      description: 'Instalação, limpeza e manutenção completa. Deixe seu ambiente na temperatura perfeita com segurança e economia.',
      icon: <Settings className="w-8 h-8 text-blue-600" />,
    },
  ];

  return (
    <section id="servicos" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-sm font-bold tracking-wider text-blue-700 uppercase mb-3">Nossos Serviços</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Soluções completas para os seus eletrodomésticos
            </h3>
            <p className="text-lg text-slate-600">
              Trabalhamos com as principais marcas do mercado, garantindo um serviço técnico de alto padrão direto na sua residência.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all hover:-translate-y-1 h-full group">
                <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center text-blue-700 mb-6 group-hover:bg-blue-600 transition-colors">
                  {/* Clone element to change color on hover if needed, or rely on CSS */}
                  <div className="group-hover:text-white transition-colors [&>svg]:text-inherit">
                    {service.icon}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="mt-16 text-center">
           <a
              href="https://wa.me/5513982056516"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-sm font-bold shadow-lg shadow-green-200 transition-all hover:-translate-y-1"
            >
              Qual o problema do seu aparelho? Fale com a gente!
           </a>
        </FadeIn>
      </div>
    </section>
  );
}
