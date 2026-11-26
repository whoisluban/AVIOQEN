import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, Calendar, Ticket, MessageSquare } from 'lucide-react';
import {
  CATALOG_OFFERINGS,
  FEATURED_OFFERING,
  INAUGURAL_ROUTES,
  SPONSOR_AIRLINES,
  formatCOP,
} from '../data/avioqenData';

export type ConversionMode = 'registrar' | 'comprar' | 'agendar';

interface ConversionHubProps {
  mode: ConversionMode;
  onModeChange: (mode: ConversionMode) => void;
  preselectedProductId: string;
  preselectedRouteId: string;
}

interface SubmissionReceipt {
  mode: ConversionMode;
  referenceCode: string;
  title: string;
  summary: string;
  email: string;
  totalAmount?: number;
}

const BUYABLE_ITEMS = [
  {
    id: 'pase-inaugural',
    name: FEATURED_OFFERING.title,
    price: FEATURED_OFFERING.price,
    unit: 'COP por trayecto',
    isPerLeg: true,
  },
  ...CATALOG_OFFERINGS.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    unit: item.priceUnit,
    isPerLeg: item.isPerLeg ?? false,
  })),
];

export function ConversionHub({
  mode,
  onModeChange,
  preselectedProductId,
  preselectedRouteId,
}: ConversionHubProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Registro state
  const [attendanceType, setAttendanceType] = useState<'presencial' | 'streaming'>('presencial');
  const [city, setCity] = useState('Bogotá');

  // Compra state
  const [selectedProductId, setSelectedProductId] = useState(preselectedProductId);
  const [selectedRouteId, setSelectedRouteId] = useState(preselectedRouteId);
  const [selectedAirlineId, setSelectedAirlineId] = useState<string>('avianca');
  const [tripType, setTripType] = useState<'ida_regreso' | 'solo_ida'>('ida_regreso');
  const [passengers, setPassengers] = useState(1);
  const [travelDate, setTravelDate] = useState('2026-12-14');
  const [returnDate, setReturnDate] = useState('2026-12-21');

  // Agendar / Info state
  const [inquiryTopic, setInquiryTopic] = useState('Tarifas corporativas y eventos');
  const [preferredTime, setPreferredTime] = useState('Mañana (09:00 - 12:00)');
  const [message, setMessage] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (preselectedProductId) {
      setSelectedProductId(preselectedProductId);
    }
  }, [preselectedProductId]);

  useEffect(() => {
    if (preselectedRouteId) {
      setSelectedRouteId(preselectedRouteId);
      const matchedRoute = INAUGURAL_ROUTES.find((r) => r.id === preselectedRouteId);
      if (matchedRoute) {
        const matchedSponsor = SPONSOR_AIRLINES.find(
          (a) => a.name.toLowerCase() === matchedRoute.airlineName.toLowerCase()
        );
        if (matchedSponsor) {
          setSelectedAirlineId(matchedSponsor.id);
        }
      }
    }
  }, [preselectedRouteId]);

  const activeProduct =
    BUYABLE_ITEMS.find((item) => item.id === selectedProductId) ?? BUYABLE_ITEMS[0];
  const activeRoute =
    INAUGURAL_ROUTES.find((route) => route.id === selectedRouteId) ?? INAUGURAL_ROUTES[0];
  const activeAirline =
    SPONSOR_AIRLINES.find((airline) => airline.id === selectedAirlineId) ?? SPONSOR_AIRLINES[0];
  const legMultiplier = tripType === 'ida_regreso' && activeProduct.isPerLeg ? 2 : 1;
  const calculatedTotal = activeProduct.price * passengers * legMultiplier;

  const generateReference = (prefix: string) => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    return `${prefix}-${randomNum}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 3) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (mode === 'comprar') {
      if (!travelDate) {
        setErrorMsg('Selecciona una fecha de salida.');
        return;
      }
      if (tripType === 'ida_regreso') {
        if (!returnDate) {
          setErrorMsg('Selecciona una fecha de regreso.');
          return;
        }
        if (returnDate < travelDate) {
          setErrorMsg('La fecha de regreso no puede ser anterior a la fecha de salida.');
          return;
        }
      }

      const tripSummary =
        tripType === 'ida_regreso'
          ? `Ida y regreso · Salida ${travelDate} · Regreso ${returnDate}`
          : `Solo ida · Salida ${travelDate}`;

      setReceipt({
        mode: 'comprar',
        referenceCode: generateReference('AVQ-TKT'),
        title: 'Pre-reserva y compra confirmada',
        summary: `${passengers} × ${activeProduct.name} · Aerolínea: ${activeAirline.name} (Patrocinador) · Ruta ${activeRoute.originCity} (${activeRoute.originCode}) → ${activeRoute.destinationCity} (${activeRoute.destinationCode}) · ${tripSummary}.`,
        email: trimmedEmail,
        totalAmount: calculatedTotal,
      });
      return;
    }

    if (mode === 'agendar') {
      setReceipt({
        mode: 'agendar',
        referenceCode: generateReference('AVQ-CITA'),
        title: 'Asesoría agendada con éxito',
        summary: `Solicitud sobre "${inquiryTopic}" en horario ${preferredTime}. Un especialista de Avioqen te contactará pronto.`,
        email: trimmedEmail,
      });
      return;
    }

    setReceipt({
      mode: 'registrar',
      referenceCode: generateReference('AVQ-EVT'),
      title: 'Registro al evento confirmado',
      summary: `Cupo reservado para el 26 de Noviembre de 2026 (${
        attendanceType === 'presencial'
          ? `Asistencia presencial · ${city}`
          : 'Transmisión en vivo en alta definición'
      }).`,
      email: trimmedEmail,
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setErrorMsg('');
  };

  return (
    <section id="conversion" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Clear CTA Context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C97852]">
              Acción Directa · Lanzamiento Avioqen
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0369A1] tracking-tight [text-wrap:balance]">
              Da el primer paso hacia tu próximo viaje
            </h2>
            <p className="mt-4 text-base text-[#4A6270] leading-relaxed">
              Elige cómo deseas participar hoy: asegura tu lugar en el evento inaugural, adquiere
              tus tickets de primera ola o agenda una asesoría personalizada.
            </p>

            {/* Interactive Mode Selector */}
            <div className="mt-8 space-y-3" role="tablist" aria-label="Tipo de solicitud">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'registrar'}
                onClick={() => {
                  onModeChange('registrar');
                  setReceipt(null);
                  setErrorMsg('');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 cursor-pointer ${
                  mode === 'registrar'
                    ? 'bg-[#0369A1] text-white border-[#0369A1]'
                    : 'bg-[#F2F8FC] text-[#0F2736] border-[#0369A1]/15 hover:border-[#0369A1]/40'
                }`}
              >
                <Calendar
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    mode === 'registrar' ? 'text-[#E0F2FE]' : 'text-[#0369A1]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide">ME QUIERO REGISTRAR</p>
                  <p
                    className={`text-xs mt-1 ${
                      mode === 'registrar' ? 'text-[#E0F2FE]/90' : 'text-[#4A6270]'
                    }`}
                  >
                    Acredítate sin costo al evento de lanzamiento presencial o virtual.
                  </p>
                </div>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'comprar'}
                onClick={() => {
                  onModeChange('comprar');
                  setReceipt(null);
                  setErrorMsg('');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 cursor-pointer ${
                  mode === 'comprar'
                    ? 'bg-[#0369A1] text-white border-[#0369A1]'
                    : 'bg-[#F2F8FC] text-[#0F2736] border-[#0369A1]/15 hover:border-[#0369A1]/40'
                }`}
              >
                <Ticket
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    mode === 'comprar' ? 'text-[#E0F2FE]' : 'text-[#C97852]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide">COMPRAR TICKET O PASE</p>
                  <p
                    className={`text-xs mt-1 ${
                      mode === 'comprar' ? 'text-[#E0F2FE]/90' : 'text-[#4A6270]'
                    }`}
                  >
                    Reserva rutas inaugurales o servicios adicionales con tarifa preferencial.
                  </p>
                </div>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'agendar'}
                onClick={() => {
                  onModeChange('agendar');
                  setReceipt(null);
                  setErrorMsg('');
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 cursor-pointer ${
                  mode === 'agendar'
                    ? 'bg-[#0369A1] text-white border-[#0369A1]'
                    : 'bg-[#F2F8FC] text-[#0F2736] border-[#0369A1]/15 hover:border-[#0369A1]/40'
                }`}
              >
                <MessageSquare
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    mode === 'agendar' ? 'text-[#E0F2FE]' : 'text-[#0EA5E9]'
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide">
                    SOLICITAR INFORMACIÓN / AGENDAR
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      mode === 'agendar' ? 'text-[#E0F2FE]/90' : 'text-[#4A6270]'
                    }`}
                  >
                    Resuelve dudas de equipaje, convenios corporativos o agenda una llamada.
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-[#0369A1]/12 text-xs text-[#4A6270] space-y-1.5">
              <p className="font-semibold text-[#0369A1] uppercase tracking-wider">
                Atención directa por llamada o WhatsApp
              </p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                <a
                  href="tel:+573000850222"
                  className="font-medium text-[#0F2736] hover:text-[#0369A1] transition-colors"
                >
                  Llamadas: +57 300 085 0222
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://wa.me/573000850222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0F2736] hover:text-[#0369A1] transition-colors"
                >
                  WhatsApp: +57 300 085 0222
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form or Confirmation Receipt */}
          <div className="lg:col-span-7 bg-[#F2F8FC] rounded-2xl border border-[#0369A1]/15 p-7 sm:p-10">
            {receipt ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#0EA5E9]/20 text-[#0369A1] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                      Confirmación inmediata
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#0369A1]">{receipt.title}</h3>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-[#0369A1]/12 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0369A1]/10">
                    <span className="text-xs uppercase tracking-wider text-[#4A6270]">
                      Código de referencia
                    </span>
                    <span className="text-base font-bold text-[#0369A1] tabular-nums">
                      {receipt.referenceCode}
                    </span>
                  </div>

                  <p className="text-sm text-[#0F2736] leading-relaxed">{receipt.summary}</p>

                  {receipt.totalAmount !== undefined && (
                    <div className="flex items-center justify-between pt-3 border-t border-[#0369A1]/10">
                      <span className="text-sm font-medium text-[#4A6270]">
                        Total asegurado (tarifa lanzamiento)
                      </span>
                      <span className="text-xl font-bold text-[#0369A1] tabular-nums">
                        {formatCOP(receipt.totalAmount)} COP
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-[#4A6270]">
                    Enviamos los detalles completos y el pase digital a{' '}
                    <strong className="text-[#0F2736]">{receipt.email}</strong>.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0369A1] bg-white border border-[#0369A1]/25 hover:border-[#0369A1] rounded-lg transition-colors cursor-pointer"
                >
                  Realizar otra gestión
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#0369A1]/12">
                  <h3 className="text-xl font-bold text-[#0369A1]">
                    {mode === 'registrar' && 'Registro al Evento de Lanzamiento'}
                    {mode === 'comprar' && 'Adquirir Ticket o Servicio Inaugural'}
                    {mode === 'agendar' && 'Solicitar Información o Agendar Asesoría'}
                  </h3>
                  <p className="text-sm text-[#4A6270] mt-1">
                    {mode === 'registrar' &&
                      'Completa tus datos para recibir tu pase de ingreso al lanzamiento.'}
                    {mode === 'comprar' &&
                      'Selecciona tu producto, ruta y pasajeros con tarifa de primera ola.'}
                    {mode === 'agendar' &&
                      'Déjanos tus datos y selecciona el horario ideal para contactarte.'}
                  </p>
                </div>

                {/* Common Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="avioqen-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="avioqen-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ej. Laura Valentina Gómez"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] placeholder:text-[#4A6270]/60 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="avioqen-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="avioqen-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@correo.com"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] placeholder:text-[#4A6270]/60 focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/15"
                    />
                  </div>
                </div>

                {/* Mode-Specific Fields */}
                {mode === 'registrar' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5">
                        Modalidad de asistencia
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setAttendanceType('presencial')}
                          className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            attendanceType === 'presencial'
                              ? 'bg-[#0369A1] text-white border-[#0369A1]'
                              : 'bg-white text-[#4A6270] border-[#0369A1]/20 hover:border-[#0369A1]'
                          }`}
                        >
                          Presencial
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttendanceType('streaming')}
                          className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            attendanceType === 'streaming'
                              ? 'bg-[#0369A1] text-white border-[#0369A1]'
                              : 'bg-white text-[#4A6270] border-[#0369A1]/20 hover:border-[#0369A1]'
                          }`}
                        >
                          En vivo (Online)
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="avioqen-city"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                      >
                        Ciudad de origen
                      </label>
                      <input
                        id="avioqen-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bogotá"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] focus:outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/15"
                      />
                    </div>
                  </div>
                )}

                {mode === 'comprar' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="avioqen-product"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Ticket o servicio
                        </label>
                        <select
                          id="avioqen-product"
                          value={selectedProductId}
                          onChange={(e) => setSelectedProductId(e.target.value)}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] focus:outline-none focus:border-[#0369A1]"
                        >
                          {BUYABLE_ITEMS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} ({formatCOP(item.price)} COP)
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="avioqen-route"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Ruta o destino
                        </label>
                        <select
                          id="avioqen-route"
                          value={selectedRouteId}
                          onChange={(e) => setSelectedRouteId(e.target.value)}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] focus:outline-none focus:border-[#0369A1]"
                        >
                          <optgroup label="Vuelos Nacionales (Colombia)">
                            {INAUGURAL_ROUTES.filter((r) => r.scope === 'nacional').map((route) => (
                              <option key={route.id} value={route.id}>
                                {route.originCity} ({route.originCode}) → {route.destinationCity} (
                                {route.destinationCode})
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Turismo Internacional">
                            {INAUGURAL_ROUTES.filter((r) => r.scope === 'internacional').map(
                              (route) => (
                                <option key={route.id} value={route.id}>
                                  {route.originCity} ({route.originCode}) → {route.destinationCity}{' '}
                                  ({route.destinationCode})
                                </option>
                              )
                            )}
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5">
                          Tipo de viaje
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setTripType('ida_regreso')}
                            className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                              tripType === 'ida_regreso'
                                ? 'bg-[#0369A1] text-white border-[#0369A1]'
                                : 'bg-white text-[#4A6270] border-[#0369A1]/20 hover:border-[#0369A1]'
                            }`}
                          >
                            Ida y regreso
                          </button>
                          <button
                            type="button"
                            onClick={() => setTripType('solo_ida')}
                            className={`py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                              tripType === 'solo_ida'
                                ? 'bg-[#0369A1] text-white border-[#0369A1]'
                                : 'bg-white text-[#4A6270] border-[#0369A1]/20 hover:border-[#0369A1]'
                            }`}
                          >
                            Solo ida
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="avioqen-passengers"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Pasajeros / Unidades
                        </label>
                        <select
                          id="avioqen-passengers"
                          value={passengers}
                          onChange={(e) => setPassengers(Number(e.target.value))}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] tabular-nums focus:outline-none focus:border-[#0369A1]"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'pasajero' : 'pasajeros'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="avioqen-date"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Fecha de salida
                        </label>
                        <input
                          id="avioqen-date"
                          type="date"
                          value={travelDate}
                          min="2026-11-27"
                          onChange={(e) => {
                            const nextStart = e.target.value;
                            setTravelDate(nextStart);
                            if (returnDate && nextStart > returnDate) {
                              setReturnDate(nextStart);
                            }
                          }}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] tabular-nums focus:outline-none focus:border-[#0369A1]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="avioqen-return-date"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Fecha de regreso
                        </label>
                        <input
                          id="avioqen-return-date"
                          type="date"
                          value={tripType === 'ida_regreso' ? returnDate : ''}
                          min={travelDate || '2026-11-27'}
                          disabled={tripType === 'solo_ida'}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] tabular-nums focus:outline-none focus:border-[#0369A1] disabled:bg-[#E0F2FE]/40 disabled:text-[#4A6270]/60 disabled:cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* 4 Sponsor Airlines Selector */}
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-2">
                        Aerolínea patrocinadora (Nacional e Internacional)
                      </span>
                      <div
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                        role="radiogroup"
                        aria-label="Seleccionar aerolínea patrocinadora"
                      >
                        {SPONSOR_AIRLINES.map((airline) => {
                          const isSelected = airline.id === selectedAirlineId;
                          return (
                            <button
                              key={airline.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => setSelectedAirlineId(airline.id)}
                              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0369A1] text-white border-[#0369A1]'
                                  : 'bg-white text-[#0F2736] border-[#0369A1]/20 hover:border-[#0369A1]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-bold">{airline.name}</span>
                                <span
                                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                                    isSelected ? 'text-[#E0F2FE]' : 'text-[#C97852]'
                                  }`}
                                >
                                  Patrocinador
                                </span>
                              </div>
                              <p
                                className={`text-[11px] mt-0.5 ${
                                  isSelected ? 'text-[#E0F2FE]/85' : 'text-[#4A6270]'
                                }`}
                              >
                                {airline.coverage}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl border border-[#0369A1]/12 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#4A6270]">
                          {activeAirline.name} ·{' '}
                          {tripType === 'ida_regreso' ? 'Ida y regreso' : 'Solo ida'}
                        </p>
                        <p className="text-sm font-semibold text-[#0F2736]">
                          {passengers} × {activeProduct.name}
                          {legMultiplier === 2 ? ' (2 trayectos)' : ''}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-[#0369A1] tabular-nums">
                          {formatCOP(calculatedTotal)}
                        </span>
                        <span className="ml-1.5 text-xs font-semibold text-[#4A6270]">COP</span>
                      </div>
                    </div>
                  </>
                )}

                {mode === 'agendar' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="avioqen-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Teléfono / WhatsApp
                        </label>
                        <input
                          id="avioqen-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+57 300 085 0222"
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] placeholder:text-[#4A6270]/60 focus:outline-none focus:border-[#0369A1]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="avioqen-slot"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                        >
                          Franja horaria preferida
                        </label>
                        <select
                          id="avioqen-slot"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] focus:outline-none focus:border-[#0369A1]"
                        >
                          <option value="Mañana (09:00 - 12:00)">Mañana (09:00 - 12:00)</option>
                          <option value="Tarde (14:00 - 17:30)">Tarde (14:00 - 17:30)</option>
                          <option value="Noche (18:00 - 20:00)">Noche (18:00 - 20:00)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="avioqen-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                      >
                        Motivo de consulta
                      </label>
                      <select
                        id="avioqen-topic"
                        value={inquiryTopic}
                        onChange={(e) => setInquiryTopic(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] focus:outline-none focus:border-[#0369A1]"
                      >
                        <option value="Tarifas corporativas y eventos">
                          Tarifas corporativas y eventos
                        </option>
                        <option value="Asistencia especial y equipaje">
                          Asistencia especial y equipaje
                        </option>
                        <option value="Acreditación de prensa e invitados">
                          Acreditación de prensa e invitados
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="avioqen-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0369A1] mb-1.5"
                      >
                        Comentarios adicionales
                      </label>
                      <textarea
                        id="avioqen-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntanos sobre tus fechas, número de viajeros o requerimientos..."
                        className="w-full px-4 py-3 text-sm bg-white border border-[#0369A1]/20 rounded-lg text-[#0F2736] placeholder:text-[#4A6270]/60 focus:outline-none focus:border-[#0369A1]"
                      />
                    </div>
                  </>
                )}

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-[#B26440] bg-[#C97852]/12 border border-[#C97852]/30 rounded-lg px-4 py-3"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className={`w-full py-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white rounded-lg transition-colors duration-150 cursor-pointer ${
                      mode === 'comprar'
                        ? 'bg-[#C97852] hover:bg-[#B26440]'
                        : 'bg-[#0369A1] hover:bg-[#075985]'
                    }`}
                  >
                    {mode === 'registrar' && 'CONFIRMAR MI REGISTRO AL EVENTO'}
                    {mode === 'comprar' && `COMPRAR AHORA · ${formatCOP(calculatedTotal)} COP`}
                    {mode === 'agendar' && 'ENVIAR SOLICITUD Y AGENDAR'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
