"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, ChevronRight } from "lucide-react"
import CafeImg from "@/assets/cafeAmelatte.jpg"
import ContactoImg from "@/assets/contacto4.jpg"
import TableTopImg from "@/assets/tableTop.jpg"
import VariasPresentacionesImg from "@/assets/VariasPresentaciones.jpg"
import VendingImg from "@/assets/vending.jpg"

type Idioma = "es" | "en"

const HITOS = [
  { valor: "2008", etiqueta: "Nace la marca", detalle: "Tradición familiar del viejo Caldas" },
  { valor: "100%", etiqueta: "Café Arábigo", detalle: "Calidad Premium tipo exportación" },
  { valor: "Anserma", etiqueta: "Origen Caldas", detalle: "Junto a la cooperativa de caficultores" },
]

const PILARES = [
  {
    numero: "01",
    titulo: "¿Quiénes somos?",
    descripcion:
      "Somos una empresa que nace del corazón del viejo Caldas para ofrecer un café de la mejor calidad y sabor.",
    imagen: CafeImg,
    imagenAlt: "Café Amelatte del viejo Caldas",
    acento: "#E3C221",
  },
  {
    numero: "02",
    titulo: "¿Por qué elegirnos?",
    descripcion:
      "Porque somos una empresa de tradición y de calidad Premium que garantiza los más altos estándares.",
    imagen: ContactoImg,
    imagenAlt: "Proceso y tradición de Café Amelatte",
    acento: "#4FC3E8",
  },
  {
    numero: "03",
    titulo: "Variadas presentaciones",
    descripcion:
      "Ofrecemos muchas opciones para poder degustar en cualquier lugar un café de verdad.",
    imagen: VariasPresentacionesImg,
    imagenAlt: "Variadas presentaciones de café Amelatte",
    acento: "#A3E635",
  },
]

const HISTORIA = {
  es: {
    eyebrow: "Nuestra historia",
    titulo: "Un café que late en el corazón del viejo Caldas.",
    lead: "Café Amelatte es una compañía cuyo proceso nace del maravilloso mundo del café, ese café que late en el corazón de cada una de las personas que hacen parte de la tradición y cultura de la región del viejo Caldas.",
    col1: [
      "Todo lo anterior se da como resultado del trabajo arduo del caficultor que selecciona grano a grano el mejor fruto, junto con la experiencia de los abuelos de antaño.",
      "Fue a partir de esa tradición familiar que en el 2008 nace la marca Amelatte, que resume toda esa cultura y experiencia, con un café tipo exportación de calidad Premium originario del municipio de Anserma-Caldas, donde año tras año ha mejorado cada uno de sus procesos para ofrecer un café de calidad, que además, contribuye socialmente de la mano de la cooperativa de caficultores de Anserma, en planes de mejoramiento para las familias que viven del café en la región.",
    ],
    col2: [
      "En Amelatte estamos convencidos que a partir del café podemos generar lazos para la vida, por eso la importancia de estar siempre en lugares de alto tráfico con nuestro café Vending, estaciones de café en las oficinas y el café molido para el hogar.",
      "Toda una variada línea de productos, para que nuestros clientes en cualquier lugar puedan tener el placer de compartir y sentir el mejor aroma y sabor.",
      "Hoy en día, Café Amelatte sigue creciendo en otros mercados, ganando mayor posicionamiento y corazón entre consumidores de paladares exigentes que encuentran en una taza de café Amelatte, un gusto que late.",
    ],
    cita: "“En una taza de café Amelatte, un gusto que late.”",
  },
  en: {
    eyebrow: "Our story",
    titulo: "A coffee that beats in the heart of old Caldas.",
    lead: "Amelatte Coffee is a company whose process is born from the wonderful world of coffee, that coffee that beats in the heart of each of the people who are part of the tradition and culture of the old Caldas region.",
    col1: [
      "All the above is given as a result of the hard work of the coffee grower who selects grain by grain the best fruit, together with the experience of the grandparents of yesteryear.",
      "It was from this family tradition that in 2008 the Amelatte brand was born, which sums up all that culture and experience, with a Premium quality export-type coffee from the municipality of Anserma-Caldas, where year after year it has improved each one of its processes to offer quality coffee, which also contributes socially in the hands of the cooperative of coffee farmers of Anserma, in improvement plans for families that live off of coffee in the region.",
    ],
    col2: [
      "In Amelatte we are convinced that from coffee we can generate ties for life, that's why the importance of always being in places of high traffic with our coffee Vending, coffee stations in the offices and coffee grounds for the home.",
      "A varied line of products, so that our customers anywhere can have the pleasure of sharing and feeling the best aroma and flavor.",
      "Today, Amelatte coffee continues to grow in other markets, gaining greater positioning and heart among consumers of demanding palates who find in a cup of Amelatte coffee, a taste that beats.",
    ],
    cita: "“In a cup of Amelatte coffee, a taste that beats.”",
  },
} as const

export default function SomosClient() {
  const [idioma, setIdioma] = useState<Idioma>("es")
  const contenido = HISTORIA[idioma]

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
              <span className="text-white/90">Somos</span>
            </nav>

            <p className="animate-fade-in text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Desde 2008 · Anserma, Caldas
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">
              Somos <span className="text-[#C8102E]">Amelatte</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Tradición familiar, café 100 % Arábigo tipo exportación y el compromiso social con
              las familias caficultoras del viejo Caldas.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#nuestra-historia"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C8102E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#E0183A] hover:shadow-xl hover:shadow-[#C8102E]/30"
              >
                Conoce nuestra historia
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white"
              >
                Contáctanos
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-0">
            <Image
              src={VariasPresentacionesImg}
              alt="Variadas presentaciones de café Amelatte"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#202124]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#202124]/40 lg:to-transparent" />
            <div className="absolute bottom-6 right-6 hidden max-w-[230px] border-l-2 border-[#F2B84B] pl-4 text-sm leading-6 text-white/85 lg:block">
              Generamos lazos para la vida a partir de una buena taza de café.
            </div>
          </div>
        </div>
      </section>

      {/* Franja de hitos (estilo #F6F6F4) */}
      <section className="border-b border-gray-200/80 bg-[#F6F6F4] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-gray-300/60">
            {HITOS.map((h) => (
              <div key={h.etiqueta} className="text-center sm:px-6">
                <p className="text-3xl font-black tracking-tight text-[#C8102E] sm:text-4xl">
                  {h.valor}
                </p>
                <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.22em] text-gray-900">
                  {h.etiqueta}
                </p>
                <p className="mt-1 text-sm text-gray-600">{h.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historia con selector ES / EN (estilo FeaturesSection) */}
      <section
        id="nuestra-historia"
        className="relative overflow-hidden bg-white py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 -right-24 h-[30rem] w-[30rem] rounded-full border-[44px] border-[#C8102E]/[0.08]"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-gray-900/10 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C8102E]">
                {contenido.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-gray-900 sm:text-5xl">
                {contenido.titulo}
              </h2>
            </div>

            <div
              className="inline-flex w-fit rounded-full border border-gray-200 bg-[#F6F6F4] p-1"
              role="tablist"
              aria-label="Seleccionar idioma de la historia"
            >
              {(["es", "en"] as const).map((lang) => {
                const activo = idioma === lang
                return (
                  <button
                    key={lang}
                    type="button"
                    role="tab"
                    aria-selected={activo}
                    onClick={() => setIdioma(lang)}
                    className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                      activo
                        ? "bg-[#C8102E] text-white shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {lang === "es" ? "Español" : "English"}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-5 text-base leading-8 text-gray-600">
              <p className="font-bold text-gray-900">{contenido.lead}</p>
              {contenido.col1.map((parrafo, idx) => (
                <p key={idx}>{parrafo}</p>
              ))}
            </div>

            <div className="space-y-5 text-base leading-8 text-gray-600">
              {contenido.col2.map((parrafo, idx) => (
                <p key={idx}>{parrafo}</p>
              ))}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-[#C8102E] bg-[#F7F5F1] px-6 py-5 font-serif text-xl italic text-gray-900">
                {contenido.cita}
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Sección roja de marca con las 3 tarjetas (estilo FeaturedProductsSection) */}
      <section className="bg-[#C8102E] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Nuestra esencia
            </p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              Tradición, calidad y cercanía
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {PILARES.map((p) => (
              <article
                key={p.titulo}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={p.imagen}
                    alt={p.imagenAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="font-mono text-xs font-bold text-[#C8102E]">{p.numero}</span>
                  <h3 className="mt-2 text-lg font-extrabold uppercase tracking-wide text-gray-900">
                    {p.titulo}
                  </h3>
                  <div
                    className="mt-3 h-1 w-8 rounded-full transition-all duration-300 group-hover:w-16"
                    style={{ backgroundColor: p.acento }}
                  />
                  <p className="mt-4 text-sm leading-7 text-gray-600">{p.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre editorial (estilo TestimonialsSection) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
              Lleva Amelatte a tu espacio
            </h2>
            <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-[#C8102E]" />
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Descubre nuestras soluciones para hogar, oficina y alto tráfico, o escríbenos para
              recibir asesoría personalizada.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <Link
              href="/table-top"
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-100"
            >
              <Image
                src={TableTopImg}
                alt="Equipos Table Top Amelatte"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F2B84B]">
                  Estaciones de café
                </p>
                <p className="mt-1 text-2xl font-black uppercase tracking-tight">Table Top</p>
              </div>
            </Link>

            <Link
              href="/vending"
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-100"
            >
              <Image
                src={VendingImg}
                alt="Máquinas Vending Amelatte"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F2B84B]">
                  Alto tráfico
                </p>
                <p className="mt-1 text-2xl font-black uppercase tracking-tight">Vending</p>
              </div>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C8102E] px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-[#9E0C24] sm:text-sm"
            >
              Ver tienda
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-full border-2 border-gray-900 bg-white px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white sm:text-sm"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
