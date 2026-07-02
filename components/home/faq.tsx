"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { SITE_NAME } from "@/lib/site"

const faqs = [
  {
    question: "É legal jogar em casinos online em Portugal?",
    answer:
      `Sim. Desde 2015, o jogo online é legal em Portugal quando realizado junto de operadores licenciados pelo SRIJ (Serviço de Regulação e Inspeção de Jogos). No ${SITE_NAME}, apenas incluímos plataformas com licença válida.`,
  },
  {
    question: "Como identifico um operador de confiança?",
    answer:
      "Verifique se o operador exibe o selo do SRIJ no site, utiliza encriptação SSL, oferece métodos de pagamento reconhecidos e disponibiliza ferramentas de jogo responsável, como limites de depósito e autoexclusão.",
  },
  {
    question: "Quais os métodos de pagamento mais comuns?",
    answer:
      "Em Portugal, MB Way e Multibanco são amplamente utilizados. Cartões de crédito, PayPal e carteiras digitais como Skrill ou Neteller também estão disponíveis na maioria dos operadores licenciados.",
  },
  {
    question: "O que são os requisitos de aposta (rollover)?",
    answer:
      "Muitas promoções exigem que aposte o valor do bónus um determinado número de vezes antes de poder levantar ganhos associados. Recomendamos sempre a leitura completa dos termos e condições no site do operador.",
  },
  {
    question: "Qual a idade mínima para jogar online?",
    answer:
      "Em Portugal, a idade mínima legal é 18 anos. Os operadores licenciados realizam verificações de identidade (KYC) para confirmar a idade e identidade dos utilizadores.",
  },
  {
    question: `O ${SITE_NAME} recebe comissões?`,
    answer:
      `Sim. ${SITE_NAME} é um site de afiliados. Quando se regista num operador através dos nossos links, podemos receber uma comissão sem custo adicional para si. Isto não altera a nossa metodologia editorial de comparação.`,
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#F8FAFC] text-center mb-8">
          Perguntas Frequentes
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#292524]/60 border border-[#44403C] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-[#44403C]/30 transition-colors"
              >
                <span className="text-[#F8FAFC] font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-[#F59E0B] shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
