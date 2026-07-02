import { CheckCircle, Shield, CreditCard, Headphones } from "lucide-react"
import { SITE_NAME } from "@/lib/site"

const features = [
  {
    icon: Shield,
    title: "Licenciamento Verificado",
    description:
      "Incluímos apenas operadores com licença ativa emitida pelo SRIJ, a autoridade reguladora do jogo online em Portugal.",
  },
  {
    icon: CreditCard,
    title: "Métodos de Pagamento",
    description:
      "Avaliamos a disponibilidade de métodos populares em Portugal, como MB Way, Multibanco e cartões de crédito.",
  },
  {
    icon: CheckCircle,
    title: "Condições Claras",
    description:
      "Analisamos os termos das promoções disponíveis, incluindo requisitos de aposta e prazos de validade.",
  },
  {
    icon: Headphones,
    title: "Suporte ao Jogador",
    description:
      "Consideramos a qualidade do apoio ao cliente, incluindo disponibilidade de suporte em português.",
  },
]

const currentYear = new Date().getFullYear()

export function ContentSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-2xl bg-[#292524]/60 border border-[#44403C] p-8 md:p-12 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#F8FAFC] mb-6">
            Como funciona o {SITE_NAME}?
          </h2>

          <div className="prose prose-invert max-w-none">
            <p className="text-[#94A3B8] leading-relaxed mb-4">
              O {SITE_NAME} é um portal editorial de comparação dedicado a jogadores no Porto e em
              Portugal em {currentYear}. O nosso objetivo é ajudá-lo a encontrar os melhores casinos
              online licenciados, com informação estruturada e critérios transparentes.
            </p>

            <p className="text-[#94A3B8] leading-relaxed mb-4">
              Avaliamos cada plataforma com base em critérios objetivos: licenciamento SRIJ, variedade
              de jogos, métodos de pagamento, condições promocionais, ferramentas de jogo responsável e
              qualidade do suporte ao cliente. As nossas notas editoriais reflectem esta análise — não
              garantem resultados nem constituem aconselhamento financeiro.
            </p>

            <p className="text-[#94A3B8] leading-relaxed">
              Este site não opera jogos de azar. Ao clicar num operador, será redirecionado para o site
              oficial do operador, onde se aplicam os respetivos termos e condições. Jogue sempre com
              moderação e apenas o que pode permitir-se perder.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#292524]/60 border border-[#44403C] p-6 hover:border-[#F59E0B]/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-[#F59E0B]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
