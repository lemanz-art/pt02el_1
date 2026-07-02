import type { Metadata } from "next"
import { SITE_DOMAIN, SITE_EMAILS, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "Política de Privacidade | MelhoresCasinosFaro",
  description: "Saiba como o MelhoresCasinosFaro gere e protege as suas informações pessoais.",
}

const currentYear = new Date().getFullYear()
const currentMonth = new Date().toLocaleDateString("pt-PT", { month: "long" })

export default function PrivacyPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-4">
            Política de Privacidade
          </h1>
          <p className="text-[#94A3B8]">
            Atualizado em: {currentMonth} de {currentYear}
          </p>
        </div>

        <div className="rounded-2xl bg-[#292524]/60 border border-[#44403C] p-8 md:p-10">
          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">1. Compromisso com o Utilizador</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                No {SITE_NAME} ({SITE_DOMAIN}), a sua privacidade é uma prioridade. Esta política
                detalha como tratamos os dados recolhidos para lhe oferecer uma experiência segura.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">2. Dados Recolhidos</h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">
                Recolhemos dados essenciais para o funcionamento do portal:
              </p>
              <ul className="list-disc list-inside text-[#94A3B8] space-y-2">
                <li>Métricas de navegação (origem do tráfego, páginas visitadas)</li>
                <li>Informação técnica (dispositivo, navegador)</li>
                <li>Dados de contacto (nome e email submetidos voluntariamente)</li>
                <li>Cookies para optimização de performance e análise</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">3. Finalidade do Tratamento</h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">Os dados servem para:</p>
              <ul className="list-disc list-inside text-[#94A3B8] space-y-2">
                <li>Melhorar a qualidade editorial e técnica do site</li>
                <li>Compreender preferências dos utilizadores</li>
                <li>Prestar suporte aos leitores</li>
                <li>Garantir a segurança do portal</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">4. Cookies</h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">Utilizamos:</p>
              <ul className="list-disc list-inside text-[#94A3B8] space-y-2">
                <li>
                  <strong className="text-[#F8FAFC]">Cookies Funcionais:</strong> Para o
                  funcionamento correcto do site
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">Cookies de Análise:</strong> Para monitorizar
                  desempenho
                </li>
                <li>
                  <strong className="text-[#F8FAFC]">Cookies de Marketing:</strong> Relacionados com
                  ferramentas publicitárias (com o seu consentimento)
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">5. Partilha com Terceiros</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Não vendemos dados pessoais. A partilha ocorre apenas com parceiros tecnológicos (como
                ferramentas de análise) ou por imperativo legal.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">6. Direitos RGPD</h2>
              <p className="text-[#94A3B8] leading-relaxed mb-4">Pode solicitar:</p>
              <ul className="list-disc list-inside text-[#94A3B8] space-y-2">
                <li>Acesso e consulta dos dados retidos</li>
                <li>Correcção de dados desactualizados</li>
                <li>Eliminação do registo (direito ao esquecimento)</li>
                <li>Limitação ou oposição ao tratamento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">7. Segurança</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Empregamos protocolos de encriptação para mitigar riscos de acesso não autorizado.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">8. Retenção de Dados</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Os dados são conservados apenas pelo período necessário para as finalidades descritas
                ou cumprimento de prazos legais.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">9. Sites Externos</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Ao clicar em links para operadores externos, passará a estar sujeito às políticas
                desses sites. Recomendamos a leitura das respetivas declarações de privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#F8FAFC] mb-4">10. Contacto</h2>
              <p className="text-[#94A3B8] leading-relaxed">
                Para esclarecimentos ou exercício de direitos: {SITE_EMAILS.privacy}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
