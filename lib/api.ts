import { getAccountId, getApiBaseUrl } from "./env"
import { mockLandingPages, mockPartners } from "./mockDev"
import type { ApiLandingPage, ApiPageBrand, LandingPage, Partner } from "./types"

function toStr(id: number | string): string {
  return String(id)
}

function mapLandingPage(raw: ApiLandingPage): LandingPage {
  return {
    id: toStr(raw.id),
    order: raw.order,
    isActive: raw.isActive,
    headText: raw.headText ?? "",
    headParagraph: raw.headParagraph ?? "",
    pageTitle: raw.pageTitle ?? "MelhoresCasinosFaro",
    pageDescription: raw.pageDescription,
  }
}

function mapPartner(raw: ApiPageBrand): Partner | null {
  const brand = raw.brand
  if (!brand) return null

  const bonusText = raw.isBonusTextOverridden
    ? raw.overrideBonusText || brand.bonusText || ""
    : brand.bonusText || ""

  const terms = raw.terms?.trim()
  const overrideLink = raw.overrideLink?.trim()
  const partnerUrl = terms || overrideLink || raw.link || brand.link || "#"

  const logo =
    brand.lightLogoUrl ||
    brand.darkLogoUrl ||
    brand.lightLogo ||
    brand.darkLogo ||
    ""

  return {
    id: toStr(raw.id),
    name: brand.name,
    logo,
    bonusText,
    partnerUrl,
    isMobile: Boolean(raw.isMobile),
    order: raw.order ?? 999,
  }
}

export async function fetchLandingPages(): Promise<LandingPage[] | null> {
  const base = getApiBaseUrl()
  const accountId = getAccountId()
  if (!base || !accountId) return null

  try {
    const res = await fetch(
      `${base}/public/landing-pages/account/${encodeURIComponent(accountId)}`,
      { cache: "no-store" },
    )
    if (!res.ok) return null
    const data = (await res.json()) as ApiLandingPage[]
    if (!Array.isArray(data)) return null
    return data.filter((page) => page.isActive === true).map(mapLandingPage)
  } catch {
    return null
  }
}

export async function fetchPartners(
  landingPageId: string,
): Promise<Partner[] | null> {
  const base = getApiBaseUrl()
  if (!base) return null

  try {
    const res = await fetch(
      `${base}/public/page-brands/landing-page/${encodeURIComponent(landingPageId)}`,
      { cache: "no-store" },
    )
    if (!res.ok) return null
    const data = (await res.json()) as ApiPageBrand[]
    if (!Array.isArray(data)) return null
    return data
      .filter((pageBrand) => pageBrand.isActive !== false)
      .map(mapPartner)
      .filter((partner): partner is Partner => partner !== null)
  } catch {
    return null
  }
}

export function getPrimaryLandingPage(
  landingPages: LandingPage[],
): LandingPage | null {
  const byOrder = landingPages.find((page) => page.order === 1)
  return byOrder ?? landingPages[0] ?? null
}

export function filterPartnersByDevice(
  partners: Partner[],
  isMobile: boolean,
): Partner[] {
  const filtered = isMobile
    ? partners
    : partners.filter((p) => !p.isMobile)
  return [...filtered].sort((a, b) => a.order - b.order)
}

export async function getPartners(
  landingPageId: string,
  isMobile: boolean,
): Promise<Partner[]> {
  const partnersRaw = await loadPartnersWithFallback(landingPageId)
  return filterPartnersByDevice(partnersRaw, isMobile)
}

export async function loadLandingPagesWithFallback(): Promise<LandingPage[]> {
  const live = await fetchLandingPages()
  if (live?.length) return live
  return mockLandingPages
}

export async function loadPartnersWithFallback(
  landingPageId: string,
): Promise<Partner[]> {
  const live = await fetchPartners(landingPageId)
  if (live?.length) return live
  return mockPartners
}

export function getImageUrl(logo: string | undefined): string {
  if (!logo) return "/placeholder.svg"
  if (logo.startsWith("http://") || logo.startsWith("https://")) return logo
  if (logo.startsWith("/")) return logo
  const apiUrl = getApiBaseUrl()
  if (!apiUrl) return "/placeholder.svg"
  return `${apiUrl}/files/brands/${logo}`
}
