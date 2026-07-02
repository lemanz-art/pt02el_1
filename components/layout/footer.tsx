import Link from "next/link"
import Image from "next/image"
import { Logo } from "@/components/brand/logo"
import { SITE_NAME } from "@/lib/site"

const currentYear = new Date().getFullYear()

const footerLinks = {
  legal: [
    { href: "/termos-e-condicoes", label: "Termos e Condições" },
    { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  ],
  navigation: [
    { href: "/", label: "Início" },
    { href: "/sobre-nos", label: "Sobre Nós" },
    { href: "/contacto", label: "Contacto" },
  ],
}

const responsibleGamblingLinks = [
  { href: "https://www.begambleaware.org/", label: "BeGambleAware", external: true },
  { href: "https://www.gamcare.org.uk/", label: "GamCare", external: true },
  { href: "https://www.gamblingtherapy.org/", label: "Gambling Therapy", external: true },
  { href: "https://www.srij.turismodeportugal.pt/jogo-responsavel", label: "SRIJ — Jogo Responsável", external: true },
]

export function Footer() {
  return (
    <footer className="w-full bg-[#1C1917] border-t border-[#F59E0B]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex mb-4 hover:opacity-90 transition-opacity">
              <Logo className="h-11 w-auto" />
            </Link>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Guia editorial para comparar os melhores casinos online licenciados no Porto e em
              Portugal. Informação transparente, critérios claros e compromisso com o jogo
              responsável.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Navegação
            </h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94A3B8] hover:text-[#F59E0B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94A3B8] hover:text-[#F59E0B] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F8FAFC] uppercase tracking-wider mb-4">
              Jogo Responsável
            </h3>
            <ul className="space-y-3">
              {responsibleGamblingLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#94A3B8] hover:text-[#F59E0B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#44403C]">
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            <div className="relative h-12 w-12 shrink-0">
              <Image src="/images/18+.webp" alt="18+" fill className="object-contain" />
            </div>

            <div className="relative h-12 w-16 shrink-0">
              <Image src="/images/ssl.webp" alt="SSL Secure" fill className="object-contain" />
            </div>

            <a
              href="https://www.gamcare.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-12 w-20 shrink-0 hover:opacity-80 transition-opacity"
            >
              <Image src="/images/gamcare.webp" alt="GamCare" fill className="object-contain" />
            </a>

            <a
              href="https://www.gordonmoody.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-12 w-20 shrink-0 hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/goordon-moody.webp"
                alt="Gordon Moody"
                fill
                className="object-contain"
              />
            </a>

            <a
              href="https://www.icad.pt/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-12 w-20 shrink-0 hover:opacity-80 transition-opacity"
            >
              <Image src="/images/icad.webp" alt="ICAD" fill className="object-contain" />
            </a>

            <a
              href="https://www.srij.turismodeportugal.pt/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative h-12 w-20 shrink-0 hover:opacity-80 transition-opacity"
            >
              <Image src="/images/srij.webp" alt="SRIJ Portugal" fill className="object-contain" />
            </a>
          </div>

          <div className="rounded-lg bg-[#292524]/60 border border-[#44403C] p-4 mb-6">
            <p className="text-xs text-[#94A3B8] text-center leading-relaxed">
              <strong className="text-[#EF4444]">Aviso importante:</strong> O jogo envolve risco
              financeiro e pode causar dependência. Destinado exclusivamente a maiores de 18 anos.
              Este site não opera jogos de azar — apenas compara operadores licenciados. Se precisar
              de ajuda, contacte{" "}
              <a
                href="https://www.begambleaware.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:underline"
              >
                BeGambleAware.org
              </a>{" "}
              ou a linha SOS Jogo: 213 950 066.
            </p>
          </div>

          <div className="rounded-lg bg-[#292524]/40 border border-[#44403C] p-3 mb-6">
            <p className="text-xs text-[#64748B] text-center leading-relaxed">
              Divulgação de afiliados: {SITE_NAME} pode receber comissões quando utiliza links
              presentes neste site. Isto não altera a ordem editorial das nossas análises.
            </p>
          </div>

          <div className="text-center">
            <p className="text-xs text-[#64748B]">
              © {currentYear} {SITE_NAME}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
