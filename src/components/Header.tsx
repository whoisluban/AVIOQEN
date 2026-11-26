import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AvioqenLogo } from './AvioqenLogo';
import { NAV_LINKS } from '../data/avioqenData';

interface HeaderProps {
  onRegisterClick: () => void;
}

export function Header({ onRegisterClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#0369A1]/12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0369A1] rounded-sm whitespace-nowrap shrink-0"
          aria-label="Avioqen Inicio"
        >
          <AvioqenLogo variant="dark" size="sm" />
        </a>

        {/* Zone 2: Clean single-line Navigation Links (Desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0F2736]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#4A6270] hover:text-[#0369A1] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#0369A1] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0369A1]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#0369A1] hover:bg-[#075985] active:translate-y-px rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
          >
            ME QUIERO REGISTRAR
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0369A1] hover:bg-[#E0F2FE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0369A1]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#0369A1]/12 px-4 py-5 space-y-2 shadow-sm">
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-sm font-medium text-[#0F2736] hover:bg-[#E0F2FE] hover:text-[#0369A1] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#0369A1]/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRegisterClick();
              }}
              className="w-full py-3 px-5 text-xs font-semibold tracking-wider uppercase text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors cursor-pointer"
            >
              ME QUIERO REGISTRAR
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
