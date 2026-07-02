import { Info } from "lucide-react"
import { SITE_NAME } from "@/lib/site"

export function AffiliateDisclosure() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-2 pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-start gap-3 rounded-xl bg-[#292524]/80 border border-[#F59E0B]/20 px-4 py-3">
          <Info className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            <strong className="text-[#F8FAFC]">Divulgação comercial:</strong> O {SITE_NAME}
            é um site editorial de comparação. Alguns links para operadores externos são links de
            afiliado — podemos receber comissão se se registar através deles, sem custo adicional
            para si. As nossas classificações baseiam-se em critérios editoriais e não são influenciadas
            por acordos comerciais. Apenas incluímos operadores licenciados pelo SRIJ.
          </p>
        </div>
      </div>
    </section>
  )
}
