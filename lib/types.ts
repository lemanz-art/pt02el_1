export interface Partner {
  id: string
  name: string
  logo: string
  bonusText: string
  partnerUrl: string
  isMobile: boolean
  order: number
}

export interface LandingPage {
  id: string | number
  order: number
  isActive: boolean
  headText: string
  headParagraph: string
  pageTitle: string
  pageDescription?: string
}

export interface ApiBrand {
  id: string | number
  name: string
  lightLogo?: string
  darkLogo?: string
  lightLogoUrl?: string
  darkLogoUrl?: string
  bonusText: string
  link: string
}

export interface ApiPageBrand {
  id: string | number
  order: number
  isMobile: boolean
  isActive?: boolean
  isBonusTextOverridden: boolean
  overrideBonusText?: string | null
  overrideLink?: string | null
  terms?: string | null
  link?: string
  brand?: ApiBrand
}

export interface ApiLandingPage {
  id: string | number
  order: number
  isActive: boolean
  headText: string
  headParagraph: string
  pageTitle: string
  pageDescription?: string
}
