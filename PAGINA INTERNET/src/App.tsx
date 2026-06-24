import { FormEvent, useMemo, useState } from "react";

type ServiceId = "vivienda" | "interiores" | "comercial" | "gestion";

const heroImage =
  "https://images.pexels.com/photos/7045311/pexels-photo-7045311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800";

const services: Array<{
  id: ServiceId;
  label: string;
  title: string;
  copy: string;
}> = [
  {
    id: "vivienda",
    label: "Vivienda",
    title: "Residencias que elevan tu calidad de vida.",
    copy: "Diseñamos y construimos casas a medida con una lectura precisa del terreno, el clima de Baja California y la rutina de cada familia. Obra nueva, ampliaciones y remodelaciones integrales.",
  },
  {
    id: "interiores",
    label: "Interiores",
    title: "Espacios que transmiten orden, calidez y carácter.",
    copy: "Transformamos distribuciones, seleccionamos materiales, iluminación y mobiliario fijo para que cada ambiente funcione y se sienta como debe sentirse.",
  },
  {
    id: "comercial",
    label: "Comercial",
    title: "Locales y oficinas que venden antes de hablar.",
    copy: "Diseñamos espacios de atención, trabajo y venta donde la marca se percibe desde la circulación, la luz y el detalle constructivo.",
  },
  {
    id: "gestion",
    label: "Gestión",
    title: "Dirección técnica para ejecutar sin sorpresas.",
    copy: "Coordinamos anteproyecto, permisos, presupuesto, proveedores y obra. Cada decisión llega a tiempo, con información clara y costos controlados.",
  },
];

const projects = [
  {
    name: "Casa Bruma",
    location: "Residencia en Baja California",
    year: "2024",
    area: "280 m²",
    type: "Obra nueva",
    image:
      "https://images.pexels.com/photos/13752246/pexels-photo-13752246.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    description:
      "Accesos contenidos, vegetación y luz indirecta para una casa que se percibe privada sin perder apertura al paisaje.",
  },
  {
    name: "Interior Alamar",
    location: "Remodelación en Tijuana",
    year: "2023",
    area: "140 m²",
    type: "Remodelación",
    image:
      "https://images.pexels.com/photos/6580414/pexels-photo-6580414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    description:
      "Paleta oscura, madera y acentos metálicos para conectar cocina, reunión y vida diaria en un solo flujo.",
  },
  {
    name: "Galería Lineal",
    location: "Espacio comercial en Ensenada",
    year: "2024",
    area: "210 m²",
    type: "Interiorismo comercial",
    image:
      "https://images.pexels.com/photos/7045311/pexels-photo-7045311.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
    description:
      "Circulaciones limpias, escaleras protagonistas e iluminación puntual para una experiencia de compra pausada.",
  },
];

const process = [
  ["01", "Entrevista", "Relevamos necesidades, sitio, presupuesto y prioridades sin costo ni compromiso."],
  ["02", "Anteproyecto", "Planteamos el anteproyecto, delimitamos alcances y traducimos las intenciones en criterios de espacio, luz y materialidad mediante visualizaciones preliminares."],
  ["03", "Proyecto", "Desarrollamos planos ejecutivos, detalles constructivos y documentación para permisos."],
  ["04", "Obra", "Acompañamos proveedores, contratistas y decisiones hasta la entrega llave en mano."],
] as const;

const testimonials = [
  {
    quote:
      "ArqDviera convirtió una idea suelta en una casa clara, luminosa y fácil de vivir. El proceso fue ordenado y siempre supe qué seguía.",
    author: "María",
    project: "Casa familiar",
    photo:
      "https://images.pexels.com/photos/12899026/pexels-photo-12899026.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    quote:
      "El seguimiento de obra fue clave. Siempre supimos qué se decidía, cuánto costaba y qué impacto tenía. Cero sorpresas.",
    author: "Roberto",
    project: "Local comercial",
    photo:
      "https://images.pexels.com/photos/12898970/pexels-photo-12898970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    quote:
      "Necesitábamos una oficina sobria y funcional. El espacio ahora comunica mejor nuestra marca y el equipo trabaja más cómodo.",
    author: "Laura",
    project: "Oficina privada",
    photo:
      "https://images.pexels.com/photos/38139772/pexels-photo-38139772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
] as const;

const serviceOptions = [
  "Anteproyecto arquitectónico",
  "Proyecto ejecutivo",
  "Construcción de obra nueva",
  "Remodelación integral",
  "Remodelación parcial",
  "Ampliación de vivienda",
  "Interiorismo residencial",
  "Interiorismo comercial",
  "Diseño de fachada",
  "Diseño de local comercial",
  "Diseño de oficinas",
  "Dirección de obra",
  "Supervisión de obra",
  "Regularización de planos",
  "Trámites y permisos",
  "Presupuesto y estimación de obra",
  "Asesoría técnica",
  "Renders y visualización arquitectónica",
] as const;

const projectTypeOptions = [
  "Casa habitación",
  "Departamento",
  "Local comercial",
  "Oficina",
  "Restaurante o cafetería",
  "Consultorio",
  "Edificio habitacional",
  "Terreno para desarrollar",
  "Otro",
] as const;

const purposeOptions = ["Construcción", "Diseño", "Supervisión"] as const;

export default function App() {
  const [activeService, setActiveService] = useState<ServiceId>("vivienda");
  const [submitted, setSubmitted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentService = useMemo(
    () => services.find((s) => s.id === activeService) ?? services[0],
    [activeService]
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_16%_0%,rgba(198,161,91,0.10),transparent_32rem),#080806] text-[#f6f0e6] selection:bg-[#c6a15b] selection:text-[#080806]">
      {/* ─── HERO ─── */}
      <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden">
        <div
          className="hero-visual absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080806] via-[#080806]/84 to-[#080806]/20" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,6,0.12),rgba(8,8,6,0.92)),radial-gradient(circle_at_75%_20%,rgba(198,161,91,0.22),transparent_34%)]" />

        <div className="relative z-10 flex min-h-[100svh] flex-col">
          {/* Header */}
          <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 md:px-10">
            <a href="#inicio" className="group inline-flex items-center gap-4" aria-label="Ir al inicio de ArqDviera">
              <span className="brand-monogram" aria-hidden="true">AD</span>
              <span className="brand-signature brand-signature--nav">ArqDviera</span>
            </a>
            <nav className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.22em] text-[#f6f0e6]/70 md:flex" aria-label="Principal">
              <a className="transition-colors hover:text-[#c6a15b]" href="#proyectos">Proyectos</a>
              <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Servicios</a>
              <a className="transition-colors hover:text-[#c6a15b]" href="#testimonios">Testimonios</a>
              <a className="transition-colors hover:text-[#c6a15b]" href="#contacto">Contacto</a>
            </nav>
            {/* Mobile hamburger */}
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center border border-[#c6a15b]/60 text-[#c6a15b] transition-colors hover:bg-[#c6a15b] hover:text-[#080806] md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                {mobileOpen ? (
                  <path d="M2 2l16 10M18 2L2 12" />
                ) : (
                  <>
                    <line x1="0" y1="2" x2="20" y2="2" />
                    <line x1="0" y1="7" x2="14" y2="7" />
                    <line x1="0" y1="12" x2="20" y2="12" />
                  </>
                )}
              </svg>
            </button>
          </header>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="absolute inset-x-0 top-[4.5rem] z-50 border-b border-[#c6a15b]/20 bg-[#080806]/98 px-6 py-8 backdrop-blur-md md:hidden">
              <nav className="flex flex-col gap-6 text-sm font-semibold uppercase tracking-[0.24em] text-[#f6f0e6]/80" aria-label="Menú móvil">
                <a className="transition-colors hover:text-[#c6a15b]" href="#proyectos" onClick={() => setMobileOpen(false)}>Proyectos</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios" onClick={() => setMobileOpen(false)}>Servicios</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#testimonios" onClick={() => setMobileOpen(false)}>Testimonios</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#opiniones" onClick={() => setMobileOpen(false)}>Opiniones</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#contacto" onClick={() => setMobileOpen(false)}>Contacto</a>
              </nav>
              <a
                className="mt-8 inline-flex items-center justify-center bg-[#c6a15b] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#080806]"
                href="#contacto"
                onClick={() => setMobileOpen(false)}
              >
                Cotizar proyecto
              </a>
            </div>
          )}

          {/* Hero content */}
          <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pb-16 pt-8 md:px-10 md:pb-24 md:pt-12">
            <div className="max-w-4xl">
              <p className="reveal-up text-xs font-semibold uppercase tracking-[0.36em] text-[#c6a15b]">
                Arquitectura en Baja California y California, USA
              </p>
              <h1 className="reveal-up brand-signature brand-signature--hero mt-7" aria-label="ArqDviera">
                <span aria-hidden="true">ArqDviera</span>
              </h1>
              <p className="reveal-up mt-8 max-w-2xl font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#f6f0e6] md:text-5xl lg:text-6xl">
                Arquitectura que convierte cada metro en presencia, valor y permanencia.
              </p>
              <p className="reveal-up mt-6 max-w-xl text-base leading-7 text-[#f6f0e6]/65 md:text-lg">
                Diseño residencial y comercial con dirección de obra cercana. Proyectos en Baja California y California, USA.
              </p>
              <div className="reveal-up mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  className="inline-flex items-center justify-center bg-[#c6a15b] px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#080806] transition-transform duration-300 hover:-translate-y-1 hover:bg-[#f0d18a] focus:outline-none focus:ring-2 focus:ring-[#f0d18a]"
                  href="#contacto"
                >
                  Cotizar mi proyecto
                </a>
                <a
                  className="inline-flex items-center justify-center border border-[#c6a15b]/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#f6f0e6] transition-colors duration-300 hover:bg-[#c6a15b] hover:text-[#080806] focus:outline-none focus:ring-2 focus:ring-[#f0d18a]"
                  href="#proyectos"
                >
                  Ver proyectos
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ESTUDIO ─── */}
      <section className="bg-[#080806] py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[0.72fr_1.28fr] md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Estudio</p>
          <div>
            <h2 className="max-w-4xl font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
              Diseñamos espacios que elevan la vida, el trabajo y la experiencia de quienes los habitan.
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-8 text-[#f6f0e6]/65 md:text-lg">
              ArqDviera es un estudio con más de 12 años de trayectoria. Atendemos proyectos en Baja California y California, USA. Combinamos diseño riguroso, materiales honestos y dirección de obra cercana para que cada proyecto se entregue a tiempo, con costo controlado y sin sorpresas.
            </p>
            <a
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#c6a15b] transition-colors hover:text-[#f0d18a]"
              href="#contacto"
            >
              Agendar consulta gratuita
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 5h14M10 1l5 4-5 4" /></svg>
            </a>
          </div>
        </div>
      </section>

      {/* ─── SERVICIOS ─── */}
      <section id="servicios" className="border-y border-[#c6a15b]/16 bg-[radial-gradient(circle_at_85%_12%,rgba(198,161,91,0.09),transparent_28rem),#080806] py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Servicios</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
              Del primer croquis a la entrega llave en mano.
            </h2>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
            <div className="flex flex-wrap gap-3 lg:flex-col lg:gap-0" role="tablist" aria-label="Servicios de arquitectura">
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={activeService === service.id}
                  aria-controls="service-panel"
                  onClick={() => setActiveService(service.id)}
                  className={`font-display border-b px-0 py-5 text-left text-2xl font-semibold tracking-[-0.03em] transition-colors duration-300 lg:text-4xl ${
                    activeService === service.id
                      ? "border-[#c6a15b] text-[#f6f0e6]"
                      : "border-[#f6f0e6]/10 text-[#f6f0e6]/30 hover:border-[#c6a15b]/70 hover:text-[#f6f0e6]/80"
                  }`}
                >
                  {service.label}
                </button>
              ))}
            </div>

            <div id="service-panel" role="tabpanel" className="service-panel min-h-72 border-l border-[#c6a15b]/28 pl-8 md:pl-12">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c6a15b]">{currentService.label}</p>
              <h3 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
                {currentService.title}
              </h3>
              <p className="mt-8 max-w-2xl text-base leading-8 text-[#f6f0e6]/65 md:text-lg">{currentService.copy}</p>
              <a
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#c6a15b] transition-colors hover:text-[#f0d18a]"
                href="#contacto"
              >
                Solicitar cotización
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 5h14M10 1l5 4-5 4" /></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROYECTOS ─── */}
      <section id="proyectos" className="border-y border-[#c6a15b]/16 bg-[linear-gradient(180deg,#11100d,#0c0b09)] py-24 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Proyectos</p>
              <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
                Obra que habla por nosotros.
              </h2>
            </div>
            <a
              className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#c6a15b] transition-colors hover:text-[#f0d18a]"
              href="#contacto"
            >
              Ver cotización para mi proyecto
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 5h14M10 1l5 4-5 4" /></svg>
            </a>
          </div>
        </div>

        <div className="mt-18 space-y-24">
          {projects.map((project, index) => (
            <article key={project.name} className="mx-auto grid max-w-7xl gap-8 px-6 md:px-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
              <div className={`overflow-hidden border border-[#c6a15b]/18 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={project.image}
                  alt={`${project.name}, ${project.location}`}
                  className="h-[56vh] min-h-[28rem] w-full object-cover opacity-90 brightness-[0.86] contrast-[1.06] transition duration-700 hover:scale-[1.03] hover:opacity-100 hover:brightness-100"
                />
              </div>
              <div className="max-w-xl border-t border-[#c6a15b] pt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c6a15b]">{project.location}</p>
                <h3 className="mt-4 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-5xl">{project.name}</h3>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/45">
                  <span>{project.year}</span>
                  <span>{project.area}</span>
                  <span>{project.type}</span>
                </div>
                <p className="mt-5 text-base leading-8 text-[#f6f0e6]/65 md:text-lg">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="border-y border-[#c6a15b]/22 bg-[linear-gradient(135deg,rgba(198,161,91,0.08),rgba(8,8,6,0.98)),#080806] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center md:flex-row md:gap-14 md:px-10 md:text-left">
          <h2 className="flex-1 font-display text-3xl font-semibold leading-[0.96] tracking-[-0.03em] text-[#f6f0e6] md:text-5xl">
            ¿Tienes un terreno o espacio por remodelar?
          </h2>
          <p className="max-w-md text-base leading-7 text-[#f6f0e6]/65">
            Agenda una llamada sin costo. En 30 minutos te orientamos sobre alcance, tiempos y presupuesto estimado.
          </p>
          <a
            className="shrink-0 bg-[#c6a15b] px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#080806] transition-transform duration-300 hover:-translate-y-1 hover:bg-[#f0d18a]"
            href="#contacto"
          >
            Agendar llamada
          </a>
        </div>
      </section>

      {/* ─── TESTIMONIOS ─── */}
      <section id="testimonios" className="bg-[radial-gradient(circle_at_10%_10%,rgba(198,161,91,0.08),transparent_30rem),#080806] py-24 lg:py-36">
        <div id="opiniones" className="sr-only" />
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Testimonios</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
              Clientes que valoran claridad, seguimiento y resultados.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <figure key={index} className="border-t border-[#c6a15b]/50 pt-7">
                <img
                  src={testimonial.photo}
                  alt={`Retrato de ${testimonial.author}`}
                  className="testimonial-photo h-72 w-full object-cover grayscale brightness-[0.88] contrast-[1.05] transition duration-700 hover:grayscale-0 hover:brightness-100"
                />
                <div className="mt-6 flex gap-1 text-[#c6a15b]" aria-label="5 estrellas">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01z"/></svg>
                  ))}
                </div>
                <blockquote className="mt-5 text-xl font-medium leading-[1.18] tracking-[-0.02em] text-[#f6f0e6]">
                  "{testimonial.quote}"
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-[#c6a15b]">{testimonial.author}</span>
                  <span className="mt-1 block text-sm text-[#f6f0e6]/60">{testimonial.project}</span>
                </figcaption>
                <p className="mt-6 text-[10px] leading-tight tracking-[0.01em] text-[#f6f0e6]/28">
                  En protección a los clientes se excluye toda información no autorizada por el cliente.
                </p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MÉTODO ─── */}
      <section className="border-y border-[#c6a15b]/16 bg-[linear-gradient(135deg,#11100d,#090807)] py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Método</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
              Cuatro etapas para construir con certeza.
            </h2>
            <a
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#c6a15b] transition-colors hover:text-[#f0d18a]"
              href="#contacto"
            >
              Empezar con entrevista
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 5h14M10 1l5 4-5 4" /></svg>
            </a>
          </div>
          <div className="process-list relative space-y-0">
            {process.map(([number, title, copy]) => (
              <div key={number} className="grid gap-4 border-t border-[#f6f0e6]/12 py-8 sm:grid-cols-[6rem_1fr]">
                <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#c6a15b]">{number}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#f6f0e6]">{title}</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-[#f6f0e6]/60 md:text-lg">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACTO ─── */}
      <section id="contacto" className="bg-[#080806] py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Contacto</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.96] tracking-[-0.035em] text-[#f6f0e6] md:text-6xl">
              Tu proyecto empieza con una conversación.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#f6f0e6]/65 md:text-lg">
              Cuéntanos qué necesitas. En menos de 48 horas te contactamos con alcance, tiempos y presupuesto estimado.
            </p>
            <div className="mt-10 space-y-4 text-[#f6f0e6]/78">
              <a className="block text-2xl font-semibold tracking-[-0.03em] text-[#c6a15b] transition-colors hover:text-[#f0d18a]" href="tel:+526643349479">
                664 334 9479
              </a>
              <a className="block transition-colors hover:text-[#c6a15b]" href="https://wa.me/526643349479" target="_blank" rel="noreferrer">
                WhatsApp directo →
              </a>
              <p>Baja California, México · California, USA</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#f6f0e6]/10 pt-8 text-xs uppercase tracking-[0.2em] text-[#f6f0e6]/40">
              <div>
                <p className="mb-1 font-semibold text-[#c6a15b]/80">Respuesta</p>
                <p>Menos de 48 hrs</p>
              </div>
              <div>
                <p className="mb-1 font-semibold text-[#c6a15b]/80">Primera consulta</p>
                <p>Sin costo</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form luxury-surface border border-[#c6a15b]/30 p-6 text-[#f6f0e6] shadow-2xl shadow-black/30 md:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Nombre
                <input required name="name" autoComplete="name" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Tu nombre" />
              </label>
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Correo electrónico
                <input required type="email" name="email" autoComplete="email" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="tu@correo.com" />
              </label>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Teléfono
                <input required type="tel" name="phone" autoComplete="tel" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="664 334 9479" />
              </label>
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Localización
                <input required name="location" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Ciudad o colonia" />
              </label>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Persona o empresa
                <select required name="clientType" className="w-full border border-[#f6f0e6]/14 bg-[#11100d] px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors focus:border-[#c6a15b]">
                  <option>Persona</option>
                  <option>Empresa</option>
                </select>
              </label>
              <div className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                <span className="block">Contacto por</span>
                <div className="flex flex-wrap gap-5 pt-3 text-xs normal-case tracking-normal text-[#f6f0e6]/70">
                  <label className="inline-flex items-center gap-2"><input type="checkbox" name="contact_pref" value="whatsapp" defaultChecked className="accent-[#c6a15b]" /> WhatsApp</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" name="contact_pref" value="email" defaultChecked className="accent-[#c6a15b]" /> Email</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" name="contact_pref" value="telefono" className="accent-[#c6a15b]" /> Llamada</label>
                </div>
              </div>
            </div>
            <label className="mt-5 block space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
              Servicio requerido
              <select required name="service" className="w-full border border-[#f6f0e6]/14 bg-[#11100d] px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors focus:border-[#c6a15b]">
                {serviceOptions.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Tipo de proyecto
                <select required name="projectType" className="w-full border border-[#f6f0e6]/14 bg-[#11100d] px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors focus:border-[#c6a15b]">
                  {projectTypeOptions.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Finalidad
                <select required name="purpose" className="w-full border border-[#f6f0e6]/14 bg-[#11100d] px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors focus:border-[#c6a15b]">
                  {purposeOptions.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                M² (opcional)
                <input type="number" min="0" name="squareMeters" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Ej. 180" />
              </label>
            </div>
            <label className="mt-5 block space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
              Detalles adicionales
              <textarea name="message" rows={4} className="w-full resize-none border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base font-normal normal-case tracking-normal text-[#f6f0e6] outline-none transition-colors placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Plazos, presupuesto estimado, estado actual del inmueble…" />
            </label>
            <button type="submit" className="mt-7 w-full bg-[#c6a15b] px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#080806] transition-transform duration-300 hover:-translate-y-1 hover:bg-[#f0d18a] focus:outline-none focus:ring-2 focus:ring-[#f0d18a]">
              Enviar consulta
            </button>
            {submitted ? (
              <p className="mt-5 border-t border-[#c6a15b]/20 pt-5 text-sm leading-6 text-[#c6a15b]" role="status">
                Gracias. Recibimos tu consulta y te contactaremos en menos de 48 horas para agendar una primera llamada sin costo.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      {/* ─── OPINIONES ─── */}
      <section id="opiniones" className="border-y border-[#c6a15b]/16 bg-[linear-gradient(135deg,#11100d,#0c0b09)] py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c6a15b]">Opiniones</p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-[#f6f0e6]">Tu experiencia nos ayuda a mejorar</h2>
            <p className="mt-4 text-sm text-[#f6f0e6]/60">Comparte tu opinión sobre nuestros servicios. Tus comentarios se envían directamente a nuestro correo.</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement;
              const name = (form.elements.namedItem("opinionName") as HTMLInputElement).value;
              const email = (form.elements.namedItem("opinionEmail") as HTMLInputElement).value;
              const rating = (form.elements.namedItem("opinionRating") as HTMLSelectElement).value;
              const message = (form.elements.namedItem("opinionMessage") as HTMLTextAreaElement).value;

              const subject = encodeURIComponent(`Nueva opinión de ${name}`);
              const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\nCalificación: ${rating} estrellas\n\nOpinión:\n${message}`);

              window.location.href = `mailto:hola@arqdviera.com?subject=${subject}&body=${body}`;
              form.reset();
            }}
            className="mt-10 border border-[#c6a15b]/25 bg-[#0b0a08] p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Nombre
                <input required name="opinionName" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base text-[#f6f0e6] placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Tu nombre" />
              </label>
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Correo electrónico
                <input required type="email" name="opinionEmail" className="w-full border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base text-[#f6f0e6] placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="tu@correo.com" />
              </label>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
                Calificación
                <select required name="opinionRating" className="w-full border border-[#f6f0e6]/14 bg-[#11100d] px-4 py-4 text-base text-[#f6f0e6] focus:border-[#c6a15b]">
                  <option value="5">5 — Excelente</option>
                  <option value="4">4 — Muy bueno</option>
                  <option value="3">3 — Bueno</option>
                  <option value="2">2 — Regular</option>
                  <option value="1">1 — Mejorar</option>
                </select>
              </label>
              <div className="flex items-end text-xs text-[#f6f0e6]/40">Tu opinión se enviará directamente a hola@arqdviera.com</div>
            </div>
            <label className="mt-5 block space-y-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f6f0e6]/60">
              Tu opinión
              <textarea required name="opinionMessage" rows={4} className="w-full resize-none border border-[#f6f0e6]/14 bg-transparent px-4 py-4 text-base text-[#f6f0e6] placeholder:text-[#f6f0e6]/25 focus:border-[#c6a15b]" placeholder="Cuéntanos cómo fue tu experiencia con ArqDviera…" />
            </label>
            <button type="submit" className="mt-7 w-full bg-[#c6a15b] py-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#080806] transition-colors hover:bg-[#f0d18a]">
              Enviar opinión
            </button>
          </form>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-[#c6a15b]/16 bg-[#050504]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-3 md:px-10 md:py-16">
          {/* Brand */}
          <div>
            <a href="#inicio" className="group inline-flex items-center gap-4" aria-label="Ir al inicio de ArqDviera">
              <span className="brand-monogram" aria-hidden="true">AD</span>
              <span className="brand-signature brand-signature--nav">ArqDviera</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-[#f6f0e6]/50">
              Estudio de arquitectura en Baja California y California, USA. Diseño, construcción y supervisión de proyectos residenciales y comerciales.
            </p>
          </div>
          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c6a15b]/80">Navegación</p>
              <nav className="mt-4 flex flex-col gap-3 text-sm text-[#f6f0e6]/55">
                <a className="transition-colors hover:text-[#c6a15b]" href="#inicio">Inicio</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#proyectos">Proyectos</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Servicios</a>
                 <a className="transition-colors hover:text-[#c6a15b]" href="#testimonios">Testimonios</a>
                 <a className="transition-colors hover:text-[#c6a15b]" href="#opiniones">Opiniones</a>
                 <a className="transition-colors hover:text-[#c6a15b]" href="#contacto">Contacto</a>
              </nav>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c6a15b]/80">Servicios</p>
              <nav className="mt-4 flex flex-col gap-3 text-sm text-[#f6f0e6]/55">
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Vivienda</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Interiores</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Comercial</a>
                <a className="transition-colors hover:text-[#c6a15b]" href="#servicios">Gestión</a>
              </nav>
            </div>
          </div>
          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#c6a15b]/80">Contacto</p>
            <div className="mt-4 space-y-3 text-sm text-[#f6f0e6]/55">
              <a className="block font-semibold text-[#c6a15b] transition-colors hover:text-[#f0d18a]" href="tel:+526643349479">664 334 9479</a>
              <a className="block transition-colors hover:text-[#c6a15b]" href="https://wa.me/526643349479" target="_blank" rel="noreferrer">WhatsApp</a>
              <p>Baja California, México · California, USA</p>
            </div>
          </div>
        </div>
        <div className="border-t border-[#f6f0e6]/6">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row md:px-10">
            <p className="text-xs text-[#f6f0e6]/30">© {new Date().getFullYear()} ArqDviera. Todos los derechos reservados.</p>
            <p className="text-xs text-[#f6f0e6]/30">Baja California, México · California, USA</p>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING WHATSAPP ─── */}
      <a
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-110 md:bottom-8 md:right-8"
        href="https://wa.me/526643349479?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20de%20arquitectura"
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </main>
  );
}
