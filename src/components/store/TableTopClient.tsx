import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronRight, Coffee, Headphones, Layers } from "lucide-react"
import TableTopImg from "@/assets/tableTop.jpg"
import CafeImg from "@/assets/cafeAmelatte.jpg"
import ContactoImg from "@/assets/contacto4.jpg"

const PILARES = [
  {
    numero: "01",
    eyebrow: "Experiencia",
    titulo: "Café tipo espresso",
    descripcion:
      "Una preparación con carácter y calidad para que cada taza se sienta como una pausa bien merecida.",
    acento: "#E3C221",
    icono: "coffee" as const,
  },
  {
    numero: "02",
    eyebrow: "Operación",
    titulo: "Fácil de integrar",
    descripcion:
      "Una alternativa pensada para ubicarse en oficinas, salas de reuniones y zonas comunes sin complicar tu día a día.",
    acento: "#4FC3E8",
    icono: "layers" as const,
  },
  {
    numero: "03",
    eyebrow: "Acompañamiento",
    titulo: "Estamos contigo",
    descripcion:
      "Te asesoramos en la elección de la solución, los insumos y la forma de mantenerla siempre lista.",
    acento: "#A3E635",
    icono: "support" as const,
  },
]

const ESPACIOS = [
  {
    numero: "01",
    descriptor: "Bienestar laboral",
    titulo: "Para tu equipo",
    descripcion:
      "Crea un punto de encuentro que mejora la experiencia de las personas durante la jornada.",
    imagen: CafeImg,
    imagenAlt: "Café Amelatte preparado para el equipo de trabajo",
    acento: "#E3C221",
  },
  {
    numero: "02",
    descriptor: "Hospitalidad",
    titulo: "Para tus clientes",
    descripcion:
      "Recibe a tus visitantes con una taza que comunica cuidado, atención y calidad.",
    imagen: TableTopImg,
    imagenAlt: "Máquina de café Table Top en un espacio de trabajo",
    acento: "#4FC3E8",
  },
  {
    numero: "03",
    descriptor: "Versatilidad",
    titulo: "Hoteles y coworkings",
    descripcion:
      "Una estación compacta y confiable que se adapta al ritmo constante de espacios compartidos.",
    imagen: ContactoImg,
    imagenAlt: "Estación de café Amelatte para hoteles y coworkings",
    acento: "#A3E635",
  },
]

const AUDIENCIA = ["Oficinas", "Salas de reuniones", "Hoteles y coworkings"]

function PilarIcono({ tipo, acento }: { tipo: "coffee" | "layers" | "support"; acento: string }) {
  return (
    <div
      className="relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-sm ring-1 ring-black/5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
      style={{ backgroundColor: acento }}
    >
      {tipo === "coffee" ? (
        <Coffee className="h-7 w-7" strokeWidth={1.6} />
      ) : tipo === "layers" ? (
        <Layers className="h-7 w-7" strokeWidth={1.6} />
      ) : (
        <Headphones className="h-7 w-7" strokeWidth={1.6} />
      )}
    </div>
  )
}

export default function TableTopClient() {
  return (
    <>
      {/* Hero oscuro editorial (estilo BusinessLandingPage) */}
      <section className="relative overflow-hidden bg-[#202124] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#C8102E]/20 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl lg:min-h-[540px] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <nav
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-white/55"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Inicio
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-white/90">Table Top</span>
            </nav>

            <p className="animate-fade-in text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Table Top · Café para oficinas
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">
              El café de tu oficina, a otro nivel.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Instala una solución de café tipo espresso que convierte cualquier pausa en un
              momento especial. Pensada para equipos, clientes y espacios de trabajo que valoran
              el buen café.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C8102E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#E0183A] hover:shadow-xl hover:shadow-[#C8102E]/30"
              >
                Quiero más información
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#solucion-table-top"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white"
              >
                Conoce la solución
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-0">
            <Image
              src={TableTopImg}
              alt="Máquina Table Top para preparar café en una oficina"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#202124]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#202124]/40 lg:to-transparent" />
            <div className="absolute bottom-6 right-6 hidden max-w-[230px] border-l-2 border-[#F2B84B] pl-4 text-sm leading-6 text-white/85 lg:block">
              Una estación de café práctica, elegante y siempre lista.
            </div>
          </div>
        </div>
      </section>

      {/* Franja de espacios ideales (estilo #F6F6F4) */}
      <section className="border-b border-gray-200/80 bg-[#F6F6F4] py-10 sm:py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C8102E]">
            Diseñado para
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-gray-800">
            {AUDIENCIA.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-[#C8102E]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Propuesta editorial (estilo FeaturesSection) */}
      <section
        id="solucion-table-top"
        className="relative overflow-hidden bg-white py-20 text-gray-900 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 -right-24 h-[30rem] w-[30rem] rounded-full border-[44px] border-[#C8102E]/[0.08]"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-gray-900/10 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#F2B84B]">
                La propuesta Amelatte
              </p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
                Una estación de café que trabaja al ritmo de tu equipo.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-gray-600">
              Te acompañamos a encontrar la máquina, el café y la operación que mejor se adaptan
              a tu oficina para que no tengas que salir a buscar tu próximo espresso.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PILARES.map((p, i) => (
              <article
                key={p.titulo}
                className="animate-card-in group relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#C8102E]/30 hover:shadow-2xl hover:shadow-[#C8102E]/10 sm:p-9"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 select-none text-[90px] font-extrabold leading-none tracking-tighter text-gray-900/[0.05]"
                >
                  {p.numero}
                </span>

                <PilarIcono tipo={p.icono} acento={p.acento} />

                <p className="relative mt-7 text-[11px] font-bold uppercase tracking-[0.22em] text-gray-400">
                  {p.eyebrow}
                </p>
                <h3 className="relative mt-2 text-xl font-extrabold tracking-tight text-gray-900">
                  {p.titulo}
                </h3>
                <div
                  className="relative mt-4 h-1 w-8 rounded-full transition-all duration-300 ease-out group-hover:w-16"
                  style={{ backgroundColor: p.acento }}
                />
                <p className="relative mt-5 text-sm leading-7 text-gray-600">{p.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sección roja de marca con 3 tarjetas (estilo FeaturedProductsSection) */}
      <section className="bg-[#C8102E] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Pensado para ti
            </p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              Una solución que se adapta
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Eleva la experiencia diaria de tu equipo y tus visitantes con café recién preparado
              en cualquier rincón de tu empresa.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {ESPACIOS.map((e) => (
              <article
                key={e.titulo}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={e.imagen}
                    alt={e.imagenAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                    {e.descriptor}
                  </p>
                  <h3 className="mt-2 text-lg font-extrabold uppercase tracking-wide text-gray-900">
                    {e.titulo}
                  </h3>
                  <div
                    className="mt-3 h-1 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                    style={{ backgroundColor: e.acento }}
                  />
                  <p className="mt-4 text-sm leading-7 text-gray-600">{e.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre editorial (estilo TestimonialsSection) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C8102E]">
            Hablemos de tu oficina
          </p>
          <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
            Diseñemos la experiencia ideal para tu equipo
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-[#C8102E]" />
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Nuestro equipo puede orientarte con la solución Table Top más adecuada para tu
            espacio y el número de personas que lo utilizan.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C8102E] px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-[#9E0C24] sm:text-sm"
            >
              Contactar a Amelatte
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border-2 border-gray-900 bg-white px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white sm:text-sm"
            >
              Ver café e insumos
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
