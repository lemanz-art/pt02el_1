import type { Metadata } from "next"
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { SITE_EMAILS } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contacto | MelhoresCasinosFaro",
  description:
    "Entre em contacto com a equipa do MelhoresCasinosFaro. Estamos disponíveis para esclarecer dúvidas sobre o nosso guia de casinos online no Porto.",
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email Geral",
    value: SITE_EMAILS.contact,
    description: "Informações gerais e parcerias",
  },
  {
    icon: MapPin,
    title: "Localização",
    value: "Porto, Portugal",
    description: "Equipa editorial remota",
  },
  {
    icon: Clock,
    title: "Horário",
    value: "Dias úteis: 10h–18h",
    description: "Respondemos dentro de 48 horas",
  },
  {
    icon: MessageCircle,
    title: "Apoio ao Leitor",
    value: SITE_EMAILS.support,
    description: "Dúvidas sobre o site e análises",
  },
]

export default function ContactPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-4">Contacte-nos</h1>
          <p className="text-lg text-[#94A3B8]">
            Tem alguma questão ou sugestão? A nossa equipa editorial está disponível para ajudar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="rounded-xl bg-[#292524]/60 border border-[#44403C] p-6 hover:border-[#F59E0B]/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                  <info.icon className="h-6 w-6 text-[#F59E0B]" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#94A3B8] mb-1">{info.title}</h3>
                  <p className="text-lg font-semibold text-[#F8FAFC] mb-1">{info.value}</p>
                  <p className="text-sm text-[#64748B]">{info.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#292524]/60 border border-[#44403C] p-8 md:p-10">
          <h2 className="text-xl font-semibold text-[#F8FAFC] mb-6">Envie uma Mensagem</h2>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 rounded-lg bg-[#1C1917]/50 border border-[#44403C] text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#F59E0B] transition-colors"
                  placeholder="O seu nome"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#94A3B8] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-lg bg-[#1C1917]/50 border border-[#44403C] text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#F59E0B] transition-colors"
                  placeholder="exemplo@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Assunto
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="w-full px-4 py-3 rounded-lg bg-[#1C1917]/50 border border-[#44403C] text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#F59E0B] transition-colors"
                placeholder="Ex: Parceria, questão editorial..."
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#94A3B8] mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-[#1C1917]/50 border border-[#44403C] text-[#F8FAFC] placeholder-[#64748B] focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                placeholder="Escreva a sua mensagem..."
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 rounded-lg bg-[#F59E0B] text-[#1C1917] font-semibold hover:bg-[#FBBF24] transition-colors"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>

        <p className="text-sm text-[#64748B] text-center mt-8">
          Respondemos a todos os pedidos num prazo de 24 a 48 horas úteis.
        </p>
      </div>
    </div>
  )
}
