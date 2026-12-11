const SERVICES = [
  {
    title: 'Asesoramiento',
    text: 'Te ayudamos a elegir el equipo justo para tu campo, tu escala y tu bolsillo.',
  },
  {
    title: 'Venta',
    text: 'Marcas oficiales, opciones de financiación y entrega en tu campo, en cualquier punto del país.',
  },
  {
    title: 'Servicio técnico',
    text: 'Servicio técnico especializado y repuestos para que la máquina no pare en plena campaña.',
  },
]

export function Services() {
  return (
    <section aria-labelledby="servicios-titulo" className="bg-ink py-16 text-ink-foreground md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12">
        <h2
          id="servicios-titulo"
          className="font-heading text-3xl font-bold leading-tight tracking-tight text-balance md:col-span-4 md:text-4xl"
        >
          Te acompañamos antes y después de la compra
        </h2>
        <ul className="grid gap-8 sm:grid-cols-3 md:col-span-8">
          {SERVICES.map(({ title, text }) => (
            <li key={title} className="flex flex-col gap-3 border-l-2 border-accent pl-5">
              <h3 className="font-heading text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-ink-foreground/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
