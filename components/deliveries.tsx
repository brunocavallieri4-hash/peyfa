import Image from 'next/image'
import { Camera as Instagram } from 'lucide-react'
import { DELIVERIES, SITE } from '@/lib/site'

export function Deliveries() {
  return (
    <section id="entregas" className="bg-background py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary">
            Productores que ya confiaron en nosotros
          </h2>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 font-heading text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            <Instagram className="size-5" aria-hidden />
            Más entregas en @peyfa_
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {DELIVERIES.map((d) => (
            <li key={d.src}>
              <figure className="flex flex-col gap-3">
                <div className="chamfer relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={d.src}
                    alt={`${d.caption} en ${d.place}`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">{d.caption}</span>
                  <span className="text-sm text-muted-foreground">{d.place}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
