import type { LandingPage, Partner } from "./types"

export const mockLandingPages: LandingPage[] = [
  {
    id: "1",
    order: 1,
    isActive: true,
    headText: "Os Melhores Casinos Online Licenciados no Porto",
    headParagraph:
      "Guia editorial para jogadores no Porto e em Portugal. Analisamos operadores autorizados pelo SRIJ — licenciamento, pagamentos, promoções e jogo responsável.",
    pageTitle: "Melhores Casinos Online em Porto 2026 | MelhoresCasinosFaro",
    pageDescription:
      "Compare os melhores casinos online licenciados pelo SRIJ para jogadores no Porto e em Portugal. Análises editoriais com critérios claros e jogo responsável.",
  },
]

export const mockPartners: Partner[] = [
  {
    id: "1",
    name: "Operador Exemplo",
    logo: "bonus-casino.png",
    partnerUrl: "https://example.com/operador",
    bonusText: "Oferta de boas-vindas disponível — consulte T&C no site do operador",
    isMobile: false,
    order: 1,
  },
]
