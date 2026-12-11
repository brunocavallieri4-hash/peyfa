import { Logo } from '@/components/logo'
import { SITE } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="furrows text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 pb-28 md:flex-row md:justify-between md:pb-12">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-foreground/70">
            Maquinaria agrícola, neumáticos, carros y cabezales. Monte Cristo y Arroyito, Córdoba.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-ink-foreground/70">
          <a href={`mailto:${SITE.email}`} className="hover:text-ink-foreground">
            {SITE.email}
          </a>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink-foreground">
            Instagram @peyfa_
          </a>
          <a href="/legales" className="hover:text-ink-foreground">
            Privacidad, cookies y términos
          </a>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-ink-foreground/50">
          © {new Date().getFullYear()} Peyfa Maquinarias. Razón social y CUIT a confirmar.
        </p>
      </div>
    </footer>
  )
}
