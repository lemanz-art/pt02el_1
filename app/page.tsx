import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { BrandList } from "@/components/home/brand-list"
import { ContentSection } from "@/components/home/content-section"
import { FAQ } from "@/components/home/faq"
import { AffiliateDisclosure } from "@/components/home/affiliate-disclosure"
import {
  getPartners,
  getPrimaryLandingPage,
  loadLandingPagesWithFallback,
} from "@/lib/api"
import { isMobileDevice } from "@/lib/device"
import { SITE_NAME, SITE_URL } from "@/lib/site"

export async function generateMetadata(): Promise<Metadata> {
  const landingPages = await loadLandingPagesWithFallback()
  const landingPage = getPrimaryLandingPage(landingPages)

  const title =
    landingPage?.pageTitle ||
    "Melhores Casinos Online em Porto 2026 | MelhoresCasinosFaro"
  const description =
    landingPage?.pageDescription ||
    "Compare os melhores casinos online licenciados pelo SRIJ para jogadores no Porto e em Portugal. Análises editoriais com critérios claros e jogo responsável."

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: "pt_PT",
      type: "website",
    },
  }
}

export default async function HomePage() {
  const isMobile = await isMobileDevice()
  const landingPages = await loadLandingPagesWithFallback()
  const landingPage = getPrimaryLandingPage(landingPages)

  const headText =
    landingPage?.headText ||
    "Os Melhores Casinos Online Licenciados no Porto"
  const headParagraph =
    landingPage?.headParagraph ||
    "Guia editorial para jogadores no Porto e em Portugal. Analisamos operadores autorizados pelo SRIJ — licenciamento, pagamentos, promoções e jogo responsável."

  const partners = landingPage
    ? await getPartners(String(landingPage.id), isMobile)
    : []

  return (
    <>
      <Hero headText={headText} headParagraph={headParagraph} isMobile={isMobile} />
      <BrandList partners={partners} isMobile={isMobile} />
      <AffiliateDisclosure />
      <ContentSection />
      <FAQ />
    </>
  )
}
