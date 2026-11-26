import { Check, ArrowRight } from 'lucide-react';
import { FEATURED_OFFERING, formatCOP } from '../data/avioqenData';

interface FeaturedPassSectionProps {
  onBuyFeatured: () => void;
  onRegisterEvent: () => void;
}

export function FeaturedPassSection({
  onBuyFeatured,
  onRegisterEvent,
}: FeaturedPassSectionProps) {
  return (
    <section
      id="producto-destacado"
      className="bg-[#EAF5FB] py-16 lg:py-24 border-y border-[#0369A1]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Visual Showcase Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0369A1] text-white rounded-2xl p-8 sm:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E0F2FE]/85">
                Producto Destacado · Colombia
              </p>
              <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
                {FEATURED_OFFERING.title}
              </h3>
              <p className="mt-3 font-serif italic text-base sm:text-lg text-[#E0F2FE]">
                {FEATURED_OFFERING.subtitle}
              </p>
            </div>

            {/* Clean Architectural SVG Seat & Wing Illustration */}
            <div className="my-8 py-6 border-y border-white/15">
              <svg
                viewBox="0 0 360 130"
                className="w-full h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Horizon & flight trajectory */}
                <path
                  d="M12 102C92 42 224 28 348 56"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                {/* Stylized wing silhouette */}
                <path
                  d="M40 94C115 86 196 64 294 26C252 62 184 90 96 106L40 94Z"
                  fill="#38BDF8"
                  fillOpacity="0.32"
                />
                <path
                  d="M52 94C128 84 205 62 294 26"
                  stroke="#E0F2FE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Cabin windows motif */}
                <rect x="86" y="54" width="14" height="20" rx="7" stroke="#E0F2FE" strokeOpacity="0.75" strokeWidth="1.5" />
                <rect x="112" y="54" width="14" height="20" rx="7" stroke="#E0F2FE" strokeOpacity="0.75" strokeWidth="1.5" />
                <rect x="138" y="54" width="14" height="20" rx="7" fill="#C97852" fillOpacity="0.95" />
                {/* Origin & Destination nodes */}
                <circle cx="16" cy="99" r="4" fill="#E0F2FE" />
                <circle cx="344" cy="55" r="5" fill="#C97852" />
              </svg>
              <div className="mt-3 flex items-center justify-between text-xs text-[#E0F2FE]/85">
                <span>Reserva Flexible + Sala VIP</span>
                <span className="tabular-nums">Válido por 12 meses</span>
              </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#E0F2FE]/80">
                  Precio de lanzamiento
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold tabular-nums">
                    {formatCOP(FEATURED_OFFERING.price)}
                  </span>
                  <span className="text-xs font-semibold text-[#E0F2FE]">COP</span>
                  <span className="text-xs text-[#E0F2FE]/70 line-through tabular-nums">
                    {formatCOP(FEATURED_OFFERING.originalPrice)}
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-white bg-[#C97852] px-3 py-1.5 rounded-md whitespace-nowrap">
                -25% Lanzamiento
              </span>
            </div>
          </div>

          {/* Right Detailed Offer & Conversion Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center bg-white rounded-2xl border border-[#0369A1]/12 p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C97852]">
              {FEATURED_OFFERING.kicker}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0369A1] tracking-tight [text-wrap:balance]">
              Asegura tus próximos tiquetes con nuestras aerolíneas patrocinadoras
            </h2>
            <p className="mt-4 text-base text-[#4A6270] leading-relaxed">
              {FEATURED_OFFERING.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#0369A1]/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-4">
                Qué incluye el Pase Avioqen Inaugural
              </p>
              <ul className="space-y-3">
                {FEATURED_OFFERING.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0F2736]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#0EA5E9]/18 text-[#0369A1] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onBuyFeatured}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>COMPRAR PASE INAUGURAL</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onRegisterEvent}
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0369A1] bg-[#F2F8FC] border border-[#0369A1]/25 hover:border-[#0369A1] hover:bg-[#E0F2FE] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                ME QUIERO REGISTRAR AL EVENTO
              </button>
            </div>

            <p className="mt-4 text-xs font-medium text-[#C97852]">
              {FEATURED_OFFERING.savingsLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
