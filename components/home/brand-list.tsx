"use client"

import { Suspense } from "react"
import { BrandCard } from "./brand-card"
import type { Partner } from "@/lib/types"

interface BrandListProps {
  partners: Partner[]
  isMobile: boolean
}

function BrandListContent({ partners, isMobile }: BrandListProps) {
  if (partners.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[#94A3B8]">Nenhum operador disponível de momento.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {partners.map((partner, index) => (
        <BrandCard
          key={partner.id}
          partner={partner}
          isMobile={isMobile}
          rank={index + 1}
          deviceOrder={index + 1}
        />
      ))}
    </div>
  )
}

export function BrandList({ partners, isMobile }: BrandListProps) {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Suspense fallback={<div className="text-[#94A3B8]">A carregar...</div>}>
          <BrandListContent partners={partners} isMobile={isMobile} />
        </Suspense>
      </div>
    </section>
  )
}
