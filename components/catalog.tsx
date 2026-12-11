'use client'

import { BRANDS, CATEGORIES } from '@/lib/site'
import { useQuote } from '@/components/quote-context'

export function Catalog() {
  const { requestQuote } = useQuote()

  return (
    <section id="productos" className="bg-secondary py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-4">
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary">
            Qué vendemos
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            No publicamos precios porque cada campo es distinto. Contanos qué buscás y te armamos una propuesta a
            medida.
          </p>
        </div>

        <div className="flex flex-col gap-12 md:col-span-8">
          <ul className="border-t border-border">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="grid gap-2 border-b border-border py-5 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <h3 className="font-heading text-lg font-semibold text-primary">{c.title}</h3>
                <p className="text-muted-foreground">{c.description}</p>
                <button
                  type="button"
                  onClick={() => requestQuote(c.title)}
                  className="w-fit font-heading text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Consultar
                </button>
              </li>
            ))}
            <li className="grid gap-2 border-b border-border py-5 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-6">
              <h3 className="font-heading text-lg font-semibold text-primary">¿Buscás otra cosa?</h3>
              <p className="text-muted-foreground">Si no está en la lista, preguntanos igual. Lo conseguimos.</p>
              <button
                type="button"
                onClick={() => requestQuote('Otro')}
                className="w-fit font-heading text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Consultar
              </button>
            </li>
          </ul>

          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-lg font-semibold text-primary">Marcas que representamos</h3>
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {BRANDS.map((brand) => (
                <li key={brand}>
                  <button
                    type="button"
                    onClick={() => requestQuote('Maquinaria agrícola', `Me interesa la marca ${brand}.`)}
                    className="font-heading text-xl font-bold tracking-tight text-primary/80 transition-colors hover:text-accent"
                    aria-label={`Consultar por ${brand}`}
                  >
                    {brand}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
