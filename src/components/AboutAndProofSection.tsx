import { EVENT_SCHEDULE, SPONSOR_AIRLINES, TESTIMONIAL } from '../data/avioqenData';

export function AboutAndProofSection() {
  return (
    <section
      id="nosotros"
      className="bg-[#EAF5FB]/75 py-16 lg:py-24 border-y border-[#0369A1]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Row: Sobre Avioqen & Launch Event Agenda */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
              Sobre Avioqen
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0369A1] tracking-tight [text-wrap:balance]">
              Tu aliado especializado para reservar y comprar tiquetes de avión
            </h2>

            <blockquote className="mt-6 font-serif italic text-lg sm:text-xl text-[#0F2736] leading-relaxed">
              “No operamos aviones propios: conectamos tus planes con las aerolíneas más
              confiables del mercado para ofrecerte reservas claras en COP y respaldo humano en
              cada etapa.”
            </blockquote>

            <p className="mt-5 text-base text-[#4A6270] leading-relaxed">
              Avioqen nace en Colombia como una plataforma integral de emisión de tiquetes aéreos y
              servicios de viaje. En nuestro evento de lanzamiento presentamos los convenios
              preferenciales con nuestras cuatro aerolíneas patrocinadoras para vuelos nacionales e
              internacionales.
            </p>
          </div>

          {/* Launch Event Schedule Panel */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#0369A1]/12 p-7 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#0369A1]/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C97852]">
                  Agenda del Lanzamiento
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#0369A1]">
                  Jueves 26 de Noviembre · 2026
                </h3>
              </div>
              <span className="text-xs font-medium text-[#4A6270]">Entrada con registro</span>
            </div>

            <div className="mt-5 divide-y divide-[#0369A1]/10">
              {EVENT_SCHEDULE.map((slot) => (
                <div key={slot.time} className="py-4 first:pt-1 last:pb-0 flex gap-5">
                  <span className="text-xs font-bold text-[#0369A1] tabular-nums whitespace-nowrap pt-0.5 w-16 shrink-0">
                    {slot.time}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F2736]">{slot.title}</p>
                    <p className="text-xs sm:text-sm text-[#4A6270] mt-1 leading-relaxed">
                      {slot.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sponsor Airlines Band */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
                Alianzas Estratégicas
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#0369A1] tracking-tight">
                Aerolíneas Patrocinadoras de Avioqen
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4A6270]">
              Elige con cuál aerolínea deseas volar al momento de reservar tu ticket
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SPONSOR_AIRLINES.map((airline) => (
              <div
                key={airline.id}
                className="bg-white rounded-xl border border-[#0369A1]/12 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C97852]">
                    {airline.badge}
                  </p>
                  <p className="mt-2 text-lg font-bold text-[#0369A1]">{airline.name}</p>
                  <p className="text-xs font-medium text-[#0284C7] mt-0.5">{airline.coverage}</p>
                  <p className="mt-3 text-xs text-[#4A6270] leading-relaxed">
                    {airline.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Attributable Testimonial */}
        <div className="bg-white rounded-2xl border border-[#0369A1]/12 p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
                Experiencia Verificada · Programa Piloto
              </p>
              <blockquote className="mt-4 font-serif text-lg sm:text-xl lg:text-2xl text-[#0F2736] leading-relaxed">
                {TESTIMONIAL.quote}
              </blockquote>
            </div>

            <div className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-[#0369A1]/12">
              <p className="text-base font-bold text-[#0369A1]">{TESTIMONIAL.author}</p>
              <p className="text-sm text-[#4A6270] mt-0.5">{TESTIMONIAL.role}</p>
              <p className="text-xs font-medium text-[#0284C7] mt-0.5">
                {TESTIMONIAL.organization}
              </p>
              <p className="mt-4 pt-4 border-t border-[#0369A1]/10 text-xs font-semibold text-[#C97852]">
                {TESTIMONIAL.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
