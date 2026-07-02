import type { Metadata } from "next"
import { Shield, Target, Users, Award } from "lucide-react"
import { SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre Nós | MelhoresCasinosFaro",
  description:
    "Conheça o MelhoresCasinosFaro — o nosso compromisso em comparar os melhores casinos online licenciados para jogadores no Porto e em Portugal.",
}

const values = [
  {
    icon: Shield,
    title: "Transparência",
    description:
      "Apresentamos critérios de avaliação claros e divulgamos a nossa relação comercial com operadores de forma aberta.",
  },
  {
    icon: Target,
    title: "Informação Atualizada",
    description:
      "Revemos periodicamente as condições dos operadores para manter a informação o mais precisa possível.",
  },
  {
    icon: Users,
    title: "Foco no Utilizador",
    description:
      "Priorizamos a segurança, a clareza das condições e o jogo responsável nas nossas análises.",
  },
  {
    icon: Award,
    title: "Rigor Editorial",
    description:
      "Avaliamos operadores com base em critérios objetivos, independentemente de acordos comerciais.",
  },
]

const currentYear = new Date().getFullYear()

export default function AboutPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-4">
            Sobre o {SITE_NAME}
          </h1>
          <p className="text-lg text-[#94A3B8]">
            Guia editorial de comparação para jogadores no Porto e no mercado regulado de casino
            online em Portugal
          </p>
        </div>

        <div className="rounded-2xl bg-[#292524]/60 border border-[#44403C] p-8 md:p-10 mb-12">
          <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">A Nossa Missão</h2>
          <p className="text-[#94A3B8] leading-relaxed mb-6">
            O {SITE_NAME} foi criado para ajudar jogadores no Porto e em Portugal a comparar os
            melhores casinos online licenciados pelo SRIJ. Num mercado com muitas opções, oferecemos
            análises estruturadas que facilitam a tomada de decisão informada.
          </p>

          <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">Metodologia</h2>
          <p className="text-[#94A3B8] leading-relaxed mb-6">
            Analisamos licenciamento, variedade de jogos, métodos de pagamento, condições promocionais,
            ferramentas de jogo responsável e qualidade do suporte. As nossas notas editoriais
            reflectem esta avaliação — não constituem garantia de resultados.
          </p>

          <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">Jogo Responsável</h2>
          <p className="text-[#94A3B8] leading-relaxed">
            O jogo deve ser uma forma de entretenimento, nunca uma fonte de rendimento. Promovemos
            activamente o jogo responsável e disponibilizamos recursos de apoio no rodapé do site.
            Se sentir que o jogo está a afetar a sua vida, procure ajuda profissional.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-[#F8FAFC] text-center mb-8">Os Nossos Valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#292524]/60 border border-[#44403C] p-6 hover:border-[#F59E0B]/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                  <value.icon className="h-6 w-6 text-[#F59E0B]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-2">{value.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{value.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-[#292524]/60 border border-[#44403C] p-6 text-center">
          <p className="text-sm text-[#94A3B8]">
            O {SITE_NAME} actua como portal de afiliados independente. Podemos receber comissões
            quando se regista num operador através dos nossos links, sem custo para si. Apenas
            incluímos operadores licenciados em Portugal.
          </p>
          <p className="text-xs text-[#64748B] mt-4">
            © {currentYear} {SITE_NAME}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
