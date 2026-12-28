"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, Clock, Coffee, Flame, Snowflake, Sparkles, X } from "lucide-react"
import CafeImg from "@/assets/cafeAmelatte.jpg"
import TableTopImg from "@/assets/tableTop.jpg"
import ContactoImg from "@/assets/contacto4.jpg"

type CategoriaReceta = "Todas" | "Calientes" | "Con leche" | "Especiales" | "Frías"

interface Receta {
  id: string
  titulo: string
  subtitulo: string
  descripcion: string
  categoria: Exclude<CategoriaReceta, "Todas">
  tiempo: string
  dificultad: "Fácil" | "Media"
  porciones: string
  acento: string
  ingredientes: string[]
  pasos: string[]
  tip: string
  icono: "espresso" | "milk" | "chocolate" | "cold"
}

const CATEGORIAS: CategoriaReceta[] = ["Todas", "Calientes", "Con leche", "Especiales", "Frías"]

const RECETAS: Receta[] = [
  {
    id: "espresso-clasico",
    titulo: "Espresso clásico",
    subtitulo: "Intenso y con cuerpo",
    descripcion: "El corazón de todo buen café: extracción corta, crema densa y sabor intenso.",
    categoria: "Calientes",
    tiempo: "2 min",
    dificultad: "Fácil",
    porciones: "1 taza (30 ml)",
    acento: "#C8102E",
    ingredientes: [
      "9 g de café Amelatte molido fino o recién molido",
      "30 ml de agua filtrada a 92 °C",
      "Taza pequeña precalentada",
    ],
    pasos: [
      "Precalienta la taza con agua caliente para conservar la temperatura y la crema.",
      "Compacta el café en el portafiltro de manera uniforme o selecciona espresso en tu máquina Amelatte.",
      "Extrae entre 25 y 30 segundos hasta obtener una crema color avellana brillante.",
      "Sirve de inmediato para disfrutar su aroma dulce y notas a chocolate.",
    ],
    tip: "Si el café sale muy rápido y claro, prueba una molienda ligeramente más fina.",
    icono: "espresso",
  },
  {
    id: "capuchino",
    titulo: "Capuchino",
    subtitulo: "Espuma sedosa y equilibrio",
    descripcion: "Espresso con leche vaporizada y espuma cremosa, espolvoreado con cacao.",
    categoria: "Con leche",
    tiempo: "4 min",
    dificultad: "Fácil",
    porciones: "1 taza (180 ml)",
    acento: "#F2B84B",
    ingredientes: [
      "1 shot de espresso Amelatte (30 ml)",
      "120 ml de leche entera o bebida vegetal fría",
      "Cacao en polvo o canela al gusto",
    ],
    pasos: [
      "Prepara un espresso clásico en una taza mediana precalentada.",
      "Vaporiza la leche fría hasta alcanzar 60–65 °C, logrando microespuma densa y brillante.",
      "Vierte la leche en el centro de la taza integrándola suavemente con la crema del espresso.",
      "Corona con la espuma y espolvorea un toque de cacao sin azúcar o canela.",
    ],
    tip: "Mantén la proporción clásica 1/3 espresso, 1/3 leche caliente y 1/3 espuma.",
    icono: "milk",
  },
  {
    id: "latte",
    titulo: "Latte",
    subtitulo: "Suave y envolvente",
    descripcion: "Suave y equilibrado, con más leche vaporizada y una fina capa de espuma.",
    categoria: "Con leche",
    tiempo: "4 min",
    dificultad: "Fácil",
    porciones: "1 vaso (240 ml)",
    acento: "#E3C221",
    ingredientes: [
      "1 shot de espresso Amelatte (30 ml)",
      "190 ml de leche entera o deslactosada",
      "Azúcar o panela orgánica al gusto (opcional)",
    ],
    pasos: [
      "Extrae el espresso directamente en un vaso alto o taza grande.",
      "Texturiza la leche procurando una espuma más ligera y sedosa que la del capuchino.",
      "Vierte la leche despacio por el borde del vaso para crear una capa uniforme.",
      "Finaliza con una fina capa de microespuma en la superficie y disfruta caliente.",
    ],
    tip: "Las notas achocolatadas del Café Supremo resaltan de maravilla con leche cremosa.",
    icono: "milk",
  },
  {
    id: "mocaccino",
    titulo: "Mocaccino",
    subtitulo: "Café y chocolate en armonía",
    descripcion: "Espresso, chocolate y leche: el combo perfecto para los amantes del dulce.",
    categoria: "Especiales",
    tiempo: "5 min",
    dificultad: "Media",
    porciones: "1 vaso (250 ml)",
    acento: "#4FC3E8",
    ingredientes: [
      "1 shot de espresso Amelatte (30 ml)",
      "20 g de salsa de chocolate o cacao con azúcar",
      "170 ml de leche vaporizada",
      "Virutas de chocolate o crema batida (opcional)",
    ],
    pasos: [
      "Coloca la salsa de chocolate en el fondo de la taza o vaso.",
      "Vierte el espresso caliente encima y mezcla muy bien hasta disolver.",
      "Añade la leche vaporizada de forma constante formando un degradado suave.",
      "Decora con espuma y unas virutas de chocolate oscuro para servir.",
    ],
    tip: "Usar chocolate semiamargo (60 % cacao) equilibra el dulzor sin opacar el café.",
    icono: "chocolate",
  },
  {
    id: "macchiato",
    titulo: "Macchiato",
    subtitulo: "Pequeño gran carácter",
    descripcion: "Espresso manchado con una nube de espuma de leche. Intenso y elegante.",
    categoria: "Especiales",
    tiempo: "3 min",
    dificultad: "Fácil",
    porciones: "1 taza (50 ml)",
    acento: "#A3E635",
    ingredientes: [
      "1 shot de espresso Amelatte (30 ml)",
      "1 a 2 cucharadas de espuma de leche tibia",
    ],
    pasos: [
      "Prepara un espresso corto y concentrado en taza pequeña.",
      "Espuma una pequeña cantidad de leche hasta obtener crema firme y aterciopelada.",
      "Coloca una o dos cucharadas de espuma en el centro para 'manchar' el espresso.",
      "Sirve inmediatamente sin revolver para sentir primero la suavidad y luego la intensidad.",
    ],
    tip: "Ideal para después del almuerzo cuando buscas un toque suave sin perder fuerza.",
    icono: "espresso",
  },
  {
    id: "coffee-latte-frio",
    titulo: "Coffee latte frío",
    subtitulo: "Refrescante para cualquier tarde",
    descripcion: "Café, hielo y leche fría: refrescante para las tardes calurosas de oficina.",
    categoria: "Frías",
    tiempo: "5 min",
    dificultad: "Media",
    porciones: "1 vaso (300 ml)",
    acento: "#4FC3E8",
    ingredientes: [
      "1 o 2 shots de espresso Amelatte (30–60 ml)",
      "150 ml de leche fría (entera o de almendras)",
      "Hielo al gusto",
      "1 cucharadita de sirope de vainilla o azúcar (opcional)",
    ],
    pasos: [
      "Llena un vaso alto con cubos de hielo hasta tres cuartos de su capacidad.",
      "Si deseas endulzar, agrega el sirope o azúcar disuelta en el fondo.",
      "Vierte la leche fría sobre el hielo dejando espacio para el café.",
      "Agrega el espresso recién extraído lentamente para lograr el efecto en capas.",
    ],
    tip: "Deja enfriar el espresso 20 segundos antes de verterlo para que el hielo no se derrita rápido.",
    icono: "cold",
  },
]

const CONSEJOS_BARISTA = [
  {
    numero: "01",
    titulo: "Molienda fresca",
    descripcion:
      "Muele tu café Amelatte justo antes de prepararlo para conservar intactos sus aceites esenciales y notas a chocolate.",
    acento: "#E3C221",
  },
  {
    numero: "02",
    titulo: "Temperatura ideal",
    descripcion:
      "Usa agua filtrada entre 90 °C y 94 °C. El agua hirviendo puede quemar los aromas delicados del café arábigo.",
    acento: "#4FC3E8",
  },
  {
    numero: "03",
    titulo: "Leche sin hervir",
    descripcion:
      "Al vaporizar la leche, detente cerca de los 65 °C para potenciar su dulzor natural y conseguir una crema brillante.",
    acento: "#A3E635",
  },
]

function RecetaIcono({ tipo, acento }: { tipo: Receta["icono"]; acento: string }) {
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm ring-1 ring-black/5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
      style={{ backgroundColor: acento }}
    >
      {tipo === "cold" ? (
        <Snowflake className="h-6 w-6" strokeWidth={1.6} />
      ) : tipo === "chocolate" ? (
        <Sparkles className="h-6 w-6" strokeWidth={1.6} />
      ) : tipo === "milk" ? (
        <Flame className="h-6 w-6" strokeWidth={1.6} />
      ) : (
        <Coffee className="h-6 w-6" strokeWidth={1.6} />
      )}
    </div>
  )
}

export default function RecetasClient() {
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaReceta>("Todas")
  const [recetaSeleccionada, setRecetaSeleccionada] = useState<Receta | null>(null)

  const recetasFiltradas =
    categoriaActiva === "Todas"
      ? RECETAS
      : RECETAS.filter((r) => r.categoria === categoriaActiva)

  useEffect(() => {
    if (!recetaSeleccionada) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRecetaSeleccionada(null)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [recetaSeleccionada])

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
            <p className="animate-fade-in text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Para disfrutar en casa u oficina
            </p>
            <h1 className="mt-5 max-w-2xl text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">
              Recetas que despiertan el aroma.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Prepara tus bebidas favoritas paso a paso con café Amelatte 100 % Arábigo y saca el
              máximo provecho de tu máquina en cada taza.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#recetario"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#C8102E]/20 transition-all hover:-translate-y-0.5 hover:bg-[#E0183A] hover:shadow-xl hover:shadow-[#C8102E]/30"
              >
                Explorar recetas
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white"
              >
                Ver insumos en la tienda
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-0">
            <Image
              src={CafeImg}
              alt="Preparación de café Amelatte"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#202124]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#202124]/40 lg:to-transparent" />
            <div className="absolute bottom-6 right-6 hidden max-w-[230px] border-l-2 border-[#F2B84B] pl-4 text-sm leading-6 text-white/85 lg:block">
              6 preparaciones pensadas para disfrutar con café molido o en grano.
            </div>
          </div>
        </div>
      </section>

      {/* Franja intro + filtros (estilo #F6F6F4) */}
      <section id="recetario" className="border-b border-gray-200/80 bg-[#F6F6F4] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#C8102E]">
                El recetario Amelatte
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                Elige tu próxima taza.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar recetas por categoría">
              {CATEGORIAS.map((cat) => {
                const activa = categoriaActiva === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activa}
                    onClick={() => setCategoriaActiva(cat)}
                    className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
                      activa
                        ? "bg-[#C8102E] text-white shadow-md shadow-[#C8102E]/20"
                        : "border border-gray-200 bg-white text-gray-700 hover:border-gray-900 hover:text-gray-900"
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grid de recetas (estilo FeaturesSection) */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 -right-24 h-[30rem] w-[30rem] rounded-full border-[44px] border-[#C8102E]/[0.08]"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recetasFiltradas.map((r, i) => (
              <article
                key={r.id}
                onClick={() => setRecetaSeleccionada(r)}
                className="animate-card-in group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#C8102E]/30 hover:shadow-2xl hover:shadow-[#C8102E]/10 sm:p-8"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 select-none text-[88px] font-extrabold leading-none tracking-tighter text-gray-900/[0.05]"
                >
                  0{i + 1}
                </span>

                <div className="relative flex items-start justify-between gap-4">
                  <RecetaIcono tipo={r.icono} acento={r.acento} />
                  <div className="flex flex-wrap justify-end gap-1.5 pt-1 text-[11px] font-bold uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C8102E]/10 px-2.5 py-1 text-[#C8102E]">
                      <Clock className="h-3 w-3" />
                      {r.tiempo}
                    </span>
                    <span className="rounded-full bg-[#F6F6F4] px-2.5 py-1 text-gray-600">
                      {r.dificultad}
                    </span>
                  </div>
                </div>

                <p className="relative mt-7 text-[11px] font-bold uppercase tracking-[0.22em] text-gray-400">
                  {r.categoria} · {r.porciones}
                </p>
                <h3 className="relative mt-2 text-2xl font-extrabold tracking-tight text-gray-900 transition-colors group-hover:text-[#C8102E]">
                  {r.titulo}
                </h3>
                <div
                  className="relative mt-3 h-1 w-8 rounded-full transition-all duration-300 ease-out group-hover:w-16"
                  style={{ backgroundColor: r.acento }}
                />
                <p className="relative mt-4 flex-1 text-sm leading-7 text-gray-600">
                  {r.descripcion}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setRecetaSeleccionada(r)
                  }}
                  className="relative mt-6 inline-flex w-fit items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gray-900 transition-colors group-hover:text-[#C8102E]"
                >
                  Ver preparación
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloque rojo de marca (estilo FeaturedProductsSection) */}
      <section className="bg-[#C8102E] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#F2B84B]">
              Secretos del barista
            </p>
            <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              El punto exacto en cada taza
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              Tres detalles simples para resaltar las notas dulces y achocolatadas de nuestro café
              de Anserma, Caldas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {CONSEJOS_BARISTA.map((c) => (
              <article
                key={c.numero}
                className="flex flex-col rounded-2xl bg-white p-7 shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="font-mono text-sm font-bold text-[#C8102E]">{c.numero}</span>
                <h3 className="mt-4 text-lg font-extrabold uppercase tracking-wide text-gray-900">
                  {c.titulo}
                </h3>
                <div
                  className="mt-3 h-1 w-10 rounded-full"
                  style={{ backgroundColor: c.acento }}
                />
                <p className="mt-4 text-sm leading-7 text-gray-600">{c.descripcion}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galería editorial rápida (estilo ShowcaseSection) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-gray-900 sm:text-4xl">
              Lleva Amelatte a tu espacio
            </h2>
            <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-[#C8102E]" />
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Encuentra el café y los insumos ideales para preparar todas estas recetas en casa, en
              tu oficina o en tu negocio.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <Link
              href="/cafe"
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-100"
            >
              <Image
                src={ContactoImg}
                alt="Café Amelatte para preparar en casa"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F2B84B]">
                  100 % Arábigo
                </p>
                <p className="mt-1 text-2xl font-black uppercase tracking-tight">
                  Conoce nuestro café
                </p>
              </div>
            </Link>

            <Link
              href="/table-top"
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-100"
            >
              <Image
                src={TableTopImg}
                alt="Máquinas de café Table Top"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F2B84B]">
                  Para oficina o negocio
                </p>
                <p className="mt-1 text-2xl font-black uppercase tracking-tight">
                  Equipos Table Top
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-gray-900 bg-white px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white sm:text-sm"
            >
              Ver insumos en la tienda
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Modal de preparación */}
      {recetaSeleccionada && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setRecetaSeleccionada(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="receta-modal-titulo"
        >
          <div
            className="animate-scale-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#202124] px-6 py-7 text-white sm:px-8">
              <button
                type="button"
                onClick={() => setRecetaSeleccionada(null)}
                aria-label="Cerrar receta"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#C8102E]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F2B84B]">
                {recetaSeleccionada.categoria} · {recetaSeleccionada.porciones}
              </p>
              <h2
                id="receta-modal-titulo"
                className="mt-2 pr-10 text-3xl font-black uppercase tracking-tight"
              >
                {recetaSeleccionada.titulo}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-3 py-1 text-white">
                  <Clock className="h-3.5 w-3.5" />
                  {recetaSeleccionada.tiempo}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-white/90">
                  Dificultad: {recetaSeleccionada.dificultad}
                </span>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-sm leading-7 text-gray-600">
                {recetaSeleccionada.descripcion}
              </p>

              <div className="rounded-2xl bg-[#F6F6F4] p-5">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C8102E]">
                  Ingredientes
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-800">
                  {recetaSeleccionada.ingredientes.map((ing) => (
                    <li key={ing} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#C8102E]" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-gray-900">
                  Preparación paso a paso
                </h3>
                <ol className="mt-4 space-y-3">
                  {recetaSeleccionada.pasos.map((paso, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-sm leading-6 text-gray-700">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#C8102E]/10 font-mono text-xs font-bold text-[#C8102E]">
                        {idx + 1}
                      </span>
                      <span>{paso}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[#F2B84B]/40 bg-[#F7F5F1] px-5 py-4 text-sm text-gray-800">
                <span className="font-extrabold uppercase tracking-wider text-[#C8102E]">
                  Tip Amelatte:{" "}
                </span>
                {recetaSeleccionada.tip}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setRecetaSeleccionada(null)}
                  className="text-xs font-bold uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-900"
                >
                  Cerrar
                </button>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#9E0C24]"
                >
                  Comprar café e insumos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
