import type { Metadata } from "next"
import { SITE_DOMAIN, SITE_EMAILS, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "Termos e Condições | MelhoresCasinosFaro",
  description: "Consulte as normas de utilização do portal MelhoresCasinosFaro.",
}

const currentYear = new Date().getFullYear()
const currentMonth = new Date().toLocaleDateString("pt-PT", { month: "long" })

export default function TermsPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-4">Termos e Condições</h1>
          <p className="text-[#94A3B8]">
            Última revisão: {currentMonth} de {currentYear}
          </p>
        </div>

        <div className="rounded-2xl bg-[#292524]/60 border border-[#44403C] p-8 md:p-10">
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">1. Aceitação dos Termos</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Ao aceder ao {SITE_NAME} ({SITE_DOMAIN}), o utilizador aceita integralmente as
                condições aqui descritas. Este portal funciona como agregador de informação sobre
                operadores de jogo online licenciados em Portugal.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">2. Natureza do Serviço</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                O {SITE_NAME} não é um operador de jogo. A nossa função é estritamente informativa e
                comparativa, focada em operadores devidamente autorizados pelo SRIJ. Não garantimos
                resultados de jogo nem constituímos aconselhamento financeiro.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">3. Restrição Etária</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                O acesso a este site é proibido a menores de 18 anos. O utilizador declara possuir a
                idade legal necessária para aceder a conteúdos relacionados com jogos de azar.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">4. Divulgação de Afiliados</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Alguns links presentes no site são links de afiliado. O {SITE_NAME} pode receber
                comissão quando um utilizador se regista num operador através do nosso portal. Esta
                remuneração permite a sustentabilidade do projeto sem custos para o leitor e é
                divulgada de forma transparente em todo o site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">5. Limitação de Responsabilidade</h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">
                Esforçamo-nos por manter a precisão dos dados, mas não nos responsabilizamos por
                alterações nas ofertas dos operadores ou erros tipográficos. O utilizador deve
                sempre validar os termos no site do operador final.
              </p>
              <p className="text-[#94A3B8] leading-relaxed">
                Não assumimos responsabilidade por perdas financeiras resultantes da actividade de
                jogo em plataformas externas.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">6. Jogo Responsável</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                O jogo deve ser encarado como entretenimento. Se identificar sinais de dependência,
                consulte entidades como a BeGambleAware, o ICAD ou a linha SOS Jogo (213 950 066).
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">7. Propriedade Intelectual</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Todo o conteúdo original (textos e design) é propriedade do {SITE_NAME}. A cópia ou
                reprodução não autorizada será alvo das medidas legais cabíveis.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">8. Alterações</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Reservamos o direito de ajustar estes termos quando necessário, entrando as alterações
                em vigor no momento da publicação online.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">9. Foro Competente</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Para resolução de litígios emergentes da utilização deste portal, é competente o foro
                da comarca de Lisboa.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">10. Contacto Legal</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Questões relacionadas com estes termos: {SITE_EMAILS.legal}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
