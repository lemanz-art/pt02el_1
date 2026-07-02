import { Shield, BookOpen, Scale, HeartHandshake } from "lucide-react"

interface HeroProps {
  headText: string
  headParagraph: string
  isMobile: boolean
}

const badges = [
  { icon: Shield, text: "Licenciados pelo SRIJ" },
  { icon: BookOpen, text: "Análises Editoriais" },
  { icon: Scale, text: "Critérios Transparentes" },
  { icon: HeartHandshake, text: "Jogo Responsável" },
]

export function Hero({ headText, headParagraph, isMobile }: HeroProps) {
  if (isMobile) {
    return (
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-[#F8FAFC] mb-3 text-balance">{headText}</h1>
          <p className="text-sm text-[#94A3B8] mb-4 line-clamp-3">{headParagraph}</p>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-1.5 shrink-0 rounded-full bg-[#292524] px-3 py-1.5 border border-[#44403C]"
              >
                <badge.icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="text-xs text-[#CBD5E1] whitespace-nowrap">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#292524] px-4 py-2 border border-[#44403C] mb-6">
          <Shield className="h-4 w-4 text-[#F59E0B]" />
          <span className="text-sm text-[#CBD5E1]">Guia de Casinos Online — Porto &amp; Portugal</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-6 text-balance">
          {headText}
        </h1>

        <p className="text-lg md:text-xl text-[#94A3B8] max-w-3xl mx-auto mb-10 text-pretty">
          {headParagraph}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-full bg-[#292524] px-4 py-2 border border-[#44403C] hover:border-[#F59E0B]/40 transition-colors"
            >
              <badge.icon className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-sm text-[#CBD5E1]">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
