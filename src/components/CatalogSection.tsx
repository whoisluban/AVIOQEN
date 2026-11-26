import { useState } from 'react';
import { Check, Ticket, Sparkles, Globe } from 'lucide-react';
import {
  CATALOG_OFFERINGS,
  formatCOP,
  type CatalogCategory,
  type CatalogOffering,
} from '../data/avioqenData';

interface CatalogSectionProps {
  onSelectOffering: (offering: CatalogOffering) => void;
}

const FILTER_OPTIONS: { id: CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'tickets-nacionales', label: 'Nacionales (Colombia)' },
  { id: 'tickets-internacionales', label: 'Internacionales (Turismo)' },
  { id: 'servicios', label: 'Servicios' },
];

export function CatalogSection({ onSelectOffering }: CatalogSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CatalogCategory>('todos');

  const filteredItems =
    activeFilter === 'todos'
      ? CATALOG_OFFERINGS
      : CATALOG_OFFERINGS.filter((item) => item.category === activeFilter);

  return (
    <section id="catalogo" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#0369A1]/12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
              Nuestra Línea de Tickets y Servicios · Precios en COP
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0369A1] tracking-tight [text-wrap:balance]">
              Vuelos por Colombia, turismo internacional y servicios a tu medida
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar catálogo por categoría"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E0F2FE] rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0369A1] text-white'
                      : 'text-[#4A6270] hover:text-[#0369A1]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Catalog Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-[#F2F8FC] border border-[#0369A1]/12 hover:border-[#0369A1]/35 transition-colors duration-150"
            >
              <div>
                {/* Clean unboxed metadata line */}
                <div className="flex items-center justify-between gap-4 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-[#4A6270] font-medium">
                    {item.category === 'tickets-nacionales' && (
                      <Ticket className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                    )}
                    {item.category === 'tickets-internacionales' && (
                      <Globe className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                    )}
                    {item.category === 'servicios' && (
                      <Sparkles className="w-3.5 h-3.5 text-[#0EA5E9]" aria-hidden="true" />
                    )}
                    <span>{item.categoryLabel}</span>
                    {item.highlightNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#C97852] font-semibold">{item.highlightNote}</span>
                      </>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#0369A1] tracking-tight">
                  {item.name}
                </h3>
                <p className="mt-1 font-serif italic text-sm text-[#4A6270]">{item.tagline}</p>

                <p className="mt-4 text-sm text-[#0F2736] leading-relaxed">{item.description}</p>

                {item.destinations && item.destinations.length > 0 && (
                  <p className="mt-3 text-xs font-medium text-[#0284C7]">
                    Destinos: {item.destinations.join(' · ')}
                  </p>
                )}

                <ul className="mt-5 pt-5 border-t border-[#0369A1]/10 space-y-2.5">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#4A6270]">
                      <Check
                        className="w-4 h-4 text-[#0EA5E9] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Action Footer */}
              <div className="mt-8 pt-6 border-t border-[#0369A1]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-2xl font-bold text-[#0369A1] tabular-nums">
                    {formatCOP(item.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#4A6270]">{item.priceUnit}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectOffering(item)}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {item.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
