import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function Hero() {
  return (
    <section id="inicio" className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-8 pt-12 md:grid-cols-12 md:items-center md:gap-12 md:pb-12 md:pt-16">
        <div className="flex flex-col gap-7 md:col-span-5">
          <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-tight text-primary text-balance md:text-6xl">
            Maquinaria agrícola, de productor a productor.
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            Sembradoras, palas cargadoras, neumáticos, tolvas y cabezales de marcas como Apache, Lonking, Pirelli y
            Geronzi. Contanos qué necesitás y te asesoramos.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#cotizar"
              className="chamfer inline-flex items-center justify-center bg-accent px-7 py-4 font-heading text-base font-semibold text-accent-foreground transition-colors hover:bg-[#a90d26]"
            >
              Pedí tu cotización
            </a>
            <a
              href={whatsappLink('Hola Peyfa! Vengo de la web y quiero hacer una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-2 py-4 font-heading text-base font-semibold text-primary underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-5" aria-hidden />
              Escribinos por WhatsApp
            </a>
          </div>
          <p className="text-sm text-muted-foreground">Monte Cristo y Arroyito, Córdoba. Enviamos a todo el país.</p>
        </div>

        <figure className="flex flex-col gap-3 md:col-span-7">
          <div className="chamfer chamfer-lg relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src="/images/hero.jpg"
              alt="Tres productores junto a una rastra de discos Distrimaq recién entregada"
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-sm text-muted-foreground">Entrega de una rastra de discos Distrimaq.</figcaption>
        </figure>
      </div>
    </section>
  )
}
