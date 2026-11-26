import { Leaf, Compass, Clock, ShieldCheck } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/avioqenData';

function renderBenefitIcon(key: BenefitItem['iconKey']) {
  const iconProps = { className: 'w-5 h-5 text-[#0369A1]', 'aria-hidden': true as const };
  switch (key) {
    case 'sustainability':
      return <Leaf {...iconProps} />;
    case 'craft':
      return <Compass {...iconProps} />;
    case 'punctuality':
      return <Clock {...iconProps} />;
    case 'priority':
      return <ShieldCheck {...iconProps} />;
  }
}

export function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
            Propuesta de Valor
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0369A1] tracking-tight [text-wrap:balance]">
            Reserva tus tiquetes con total claridad y respaldo de aerolíneas aliadas
          </h2>
          <p className="mt-4 text-base text-[#4A6270] leading-relaxed">
            Avioqen gestiona tus reservas y compras de tickets aéreos sin letras pequeñas,
            conectándote con nuestras aerolíneas patrocinadoras nacionales e internacionales.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-[#F2F8FC] border border-[#0369A1]/12 hover:border-[#0EA5E9] transition-colors duration-150"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-[#0EA5E9]/15 flex items-center justify-center">
                    {renderBenefitIcon(benefit.iconKey)}
                  </div>
                  <span className="text-xs font-semibold text-[#0284C7] tabular-nums">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[#0369A1] leading-snug">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4A6270] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
