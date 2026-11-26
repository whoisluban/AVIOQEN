import { AvioqenLogo } from './AvioqenLogo';
import { NAV_LINKS } from '../data/avioqenData';

export function Footer() {
  return (
    <footer className="bg-[#0369A1] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <AvioqenLogo variant="light" size="md" />
            <p className="font-serif italic text-base text-[#E0F2FE]">
              Tu próximo viaje, nuestra prioridad
            </p>
            <p className="text-sm text-[#E0F2FE]/80 leading-relaxed max-w-sm">
              Plataforma colombiana para la reserva y compra de tiquetes de avión y servicios de
              viaje en alianza con Avianca, LATAM Airlines, Wingo e Iberia.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E0F2FE]/75">
              Navegación
            </p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E0F2FE]/90 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E0F2FE]/75">
              Evento &amp; Atención al Viajero
            </p>
            <div className="space-y-2 text-sm text-[#E0F2FE]/90">
              <p>Hangar Norte · Av. El Dorado, Bogotá</p>
              <p>Jueves 26 de Noviembre de 2026 · 18:30 h</p>
              <p>
                <a
                  href="mailto:contacto@avioqen.com"
                  className="hover:text-white transition-colors"
                >
                  contacto@avioqen.com
                </a>
              </p>
              <p className="flex flex-col items-start gap-2">
                <a
                  href="tel:+573000850222"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  Llamadas: +57 300 085 0222
                </a>
                <a
                  href="https://wa.me/573000850222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  WhatsApp: +57 300 085 0222
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E0F2FE]/75">
          <p>© 2026 Avioqen. Todos los derechos reservados.</p>
          <p>Identidad corporativa · Edición de Lanzamiento</p>
        </div>
      </div>
    </footer>
  );
}
