import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlaneTakeoff, Calendar, MapPin } from 'lucide-react';
import {
  HERO_METRICS,
  INAUGURAL_ROUTES,
  formatCOP,
  type RoutePreview,
  type RouteScope,
} from '../data/avioqenData';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onBuyRouteClick: (route: RoutePreview) => void;
}

const FEATURED_HERO_IDS: Record<RouteScope, string[]> = {
  nacional: ['bog-ctg', 'mde-adz', 'clo-smr'],
  internacional: ['bog-cun', 'bog-mad', 'bog-mia'],
};

export function HeroSection({ onRegisterClick, onBuyRouteClick }: HeroSectionProps) {
  const [routeScope, setRouteScope] = useState<RouteScope>('nacional');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('bog-ctg');

  const visibleRoutes = INAUGURAL_ROUTES.filter((route) =>
    FEATURED_HERO_IDS[routeScope].includes(route.id)
  );

  const activeRoute =
    visibleRoutes.find((route) => route.id === selectedRouteId) ?? visibleRoutes[0];

  const handleScopeChange = (nextScope: RouteScope) => {
    setRouteScope(nextScope);
    setSelectedRouteId(FEATURED_HERO_IDS[nextScope][0]);
  };

  return (
    <section id="inicio" className="bg-[#EAF5FB]/75 border-b border-[#0369A1]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Proposition & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Unboxed editorial metadata */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#4A6270] mb-5">
              <span>Evento de Lanzamiento Colombia</span>
              <span aria-hidden="true">·</span>
              <span>26 de Noviembre de 2026</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C97852] font-semibold">Tarifas en COP</span>
            </div>

            <h1 className="font-sans font-bold text-[#0369A1] tracking-tight text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] [text-wrap:balance]">
              AVIOQEN
            </h1>

            <p className="mt-3 font-serif italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#0F2736] leading-snug [text-wrap:balance]">
              Tu próximo viaje, nuestra prioridad
            </p>

            <p className="mt-6 text-base text-[#4A6270] leading-relaxed max-w-[54ch]">
              Tu plataforma colombiana para reservar y comprar tickets de avión en pesos
              colombianos (COP) con nuestras aerolíneas patrocinadoras aliadas, tanto en rutas
              nacionales como hacia los destinos turísticos más visitados del mundo.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-[#0369A1] hover:bg-[#075985] active:translate-y-px rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <span>ME QUIERO REGISTRAR</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onBuyRouteClick(activeRoute)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-[#C97852] hover:bg-[#B26440] active:translate-y-px rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C97852]"
              >
                <span>COMPRAR</span>
              </button>
            </div>

            {/* Quiet event details line */}
            <div className="mt-8 pt-6 border-t border-[#0369A1]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#4A6270]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                Patrocinadores: Avianca · LATAM · Wingo · Iberia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                Hangar Norte · Bogotá &amp; Transmisión Nacional
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Inaugural Boarding Pass & Route Preview */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl border border-[#0369A1]/15 p-6 sm:p-8 shadow-sm"
          >
            {/* Interactive Route Scope + Selector Tabs */}
            <div>
              <div className="flex flex-col gap-4 pb-5 border-b border-[#0369A1]/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                      Rutas Disponibles 2026
                    </p>
                    <p className="text-sm text-[#4A6270] mt-0.5">
                      Cotiza tickets con nuestras aerolíneas patrocinadoras
                    </p>
                  </div>

                  {/* Scope Toggle: Colombia vs Internacional */}
                  <div
                    role="group"
                    aria-label="Tipo de rutas"
                    className="inline-flex items-center gap-1 p-1 bg-[#F2F8FC] border border-[#0369A1]/15 rounded-lg"
                  >
                    <button
                      type="button"
                      onClick={() => handleScopeChange('nacional')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        routeScope === 'nacional'
                          ? 'bg-[#0369A1] text-white'
                          : 'text-[#4A6270] hover:text-[#0369A1]'
                      }`}
                    >
                      Colombia
                    </button>
                    <button
                      type="button"
                      onClick={() => handleScopeChange('internacional')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        routeScope === 'internacional'
                          ? 'bg-[#0369A1] text-white'
                          : 'text-[#4A6270] hover:text-[#0369A1]'
                      }`}
                    >
                      Turismo Global
                    </button>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Seleccionar ruta inaugural"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E0F2FE] rounded-lg self-start"
                >
                  {visibleRoutes.map((route) => {
                    const isActive = route.id === activeRoute.id;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedRouteId(route.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#0369A1] text-white'
                            : 'text-[#4A6270] hover:text-[#0369A1]'
                        }`}
                      >
                        {route.originCode} → {route.destinationCode}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Boarding Pass Visual Schematic */}
              <div className="mt-6 rounded-xl bg-[#F2F8FC] border border-[#0369A1]/12 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A6270] font-medium">
                  <span>
                    Opera: <strong className="text-[#0369A1]">{activeRoute.airlineName}</strong> ·{' '}
                    {activeRoute.flightCode}
                  </span>
                  <span>{activeRoute.cabin}</span>
                </div>

                {/* Route Airports & Flight Arc SVG */}
                <div className="mt-5 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-4">
                    <p className="text-3xl sm:text-4xl font-bold text-[#0369A1] tracking-tight tabular-nums">
                      {activeRoute.originCode}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#4A6270] mt-1">
                      {activeRoute.originCity}
                    </p>
                  </div>

                  <div className="col-span-4 flex flex-col items-center justify-center px-1">
                    <svg
                      viewBox="0 0 120 36"
                      className="w-full max-w-[120px] h-9 overflow-visible"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 28C36 6 84 6 114 28"
                        stroke="#0EA5E9"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <circle cx="6" cy="28" r="3" fill="#0369A1" />
                      <circle cx="114" cy="28" r="3" fill="#C97852" />
                    </svg>
                    <div className="-mt-6 bg-[#F2F8FC] px-1.5 text-[#0369A1]">
                      <PlaneTakeoff className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="mt-2 text-[11px] font-medium text-[#4A6270] text-center whitespace-nowrap">
                      {activeRoute.duration}
                    </span>
                  </div>

                  <div className="col-span-4 text-right">
                    <p className="text-3xl sm:text-4xl font-bold text-[#0369A1] tracking-tight tabular-nums">
                      {activeRoute.destinationCode}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#4A6270] mt-1">
                      {activeRoute.destinationCity}
                    </p>
                  </div>
                </div>

                {/* Perforated Ticket Divider */}
                <div className="my-6 border-t border-dashed border-[#0369A1]/20" />

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                  <div className="sm:col-span-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#4A6270]">
                      Fecha inaugural
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F2736] mt-1 tabular-nums">
                      {activeRoute.dateLabel}
                    </p>
                  </div>

                  <div className="sm:col-span-5">
                    <p className="text-[11px] uppercase tracking-wider text-[#4A6270]">
                      Tarifa lanzamiento
                    </p>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mt-1">
                      <span className="text-lg sm:text-xl font-bold text-[#0369A1] tabular-nums">
                        {formatCOP(activeRoute.launchPrice)}
                      </span>
                      <span className="text-[11px] font-semibold text-[#0369A1]">COP</span>
                      <span className="text-xs text-[#4A6270] line-through tabular-nums">
                        {formatCOP(activeRoute.regularPrice)}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-3 flex sm:justify-end">
                    <button
                      type="button"
                      onClick={() => onBuyRouteClick(activeRoute)}
                      className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0369A1] bg-white border border-[#0369A1]/25 hover:border-[#0369A1] hover:bg-[#0369A1] hover:text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#4A6270] leading-relaxed">
              {activeRoute.frequency} · Tarifas en COP con equipaje de mano 10 kg y primer cambio sin cargo.
            </p>
          </motion.div>
        </div>

        {/* Full-width 4-Column KPI / Launch Highlights Strip */}
        <div className="mt-12 pt-10 border-t border-[#0369A1]/12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold text-[#0369A1] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#0F2736]">{metric.label}</p>
              <p className="text-xs text-[#4A6270]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
