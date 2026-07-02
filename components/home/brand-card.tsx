"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { StarRating } from "@/components/ui/star-rating"
import { calculateRating, calculateStars } from "@/lib/ratings"
import { getImageUrl } from "@/lib/api"
import type { Partner } from "@/lib/types"

interface BrandCardProps {
  partner: Partner
  isMobile: boolean
  rank: number
  deviceOrder: number
}

export function BrandCard({ partner, isMobile, rank, deviceOrder }: BrandCardProps) {
  const searchParams = useSearchParams()
  const baseLink = partner.partnerUrl
  const [linkUrl, setLinkUrl] = useState(baseLink)

  const rating = calculateRating(deviceOrder)
  const stars = calculateStars(deviceOrder)
  const imageUrl = getImageUrl(partner.logo)

  const handlePartnerClick = () => {
    if (typeof window !== "undefined" && window.umami) {
      window.umami.track("partner_click", {
        partner_name: partner.name,
      })
    }
  }

  useEffect(() => {
    const gclid = searchParams.get("gclid")
    if (gclid) {
      setLinkUrl(`${baseLink}${gclid}`)
    }
  }, [searchParams, baseLink])

  if (isMobile) {
    return (
      <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handlePartnerClick}
        className="block rounded-xl bg-[#292524] border border-[#44403C] hover:border-[#F59E0B]/40 transition-all p-4"
      >
        <div className="flex justify-between gap-4 mb-4">
          <div className="relative w-48 h-24 flex items-center justify-center">
            {rank <= 3 && (
              <div className="absolute -top-1 -left-1 z-10 w-6 h-6 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center">
                <span className="text-xs font-bold text-[#1C1917]">#{rank}</span>
              </div>
            )}
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={partner.name}
              fill
              className="object-contain p-3"
            />
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-[#F59E0B]">{rating}</div>
            <StarRating stars={stars} className="mb-0.5" />
            <span className="text-[10px] text-[#64748B] uppercase tracking-wide">Nota editorial</span>
          </div>
        </div>

        <div className="mb-3">
          <p className="text-sm font-medium text-[#F8FAFC] line-clamp-2">
            {partner.bonusText}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#F59E0B] text-[#1C1917] font-semibold text-sm hover:bg-[#FBBF24] transition-colors">
          <span>Visitar Operador</span>
          <ArrowUpRight className="h-4 w-4" />
        </div>

        <p className="text-xs text-center text-[#64748B] mt-2">
          Link de afiliado · T&C aplicam-se · 18+
        </p>
      </a>
    )
  }

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={handlePartnerClick}
      className="flex items-center gap-6 rounded-xl bg-[#292524] border border-[#44403C] hover:border-[#F59E0B]/40 transition-all p-6 group"
    >
      <div className="shrink-0 w-8 text-center">
        {rank <= 3 ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center">
            <span className="text-sm font-bold text-[#1C1917]">#{rank}</span>
          </div>
        ) : (
          <span className="text-lg font-bold text-[#64748B]">#{rank}</span>
        )}
      </div>

      <div className="relative w-44 h-28 flex items-center justify-center">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={partner.name}
          fill
          className="object-contain p-2"
        />
      </div>

      <div className="shrink-0 text-center px-4">
        <div className="text-3xl font-bold text-[#F59E0B]">{rating}</div>
        <StarRating stars={stars} className="justify-center mb-1" />
        <span className="text-[10px] text-[#64748B] uppercase tracking-wide">Nota editorial</span>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-bold text-[#F8FAFC] mb-2 truncate">{partner.name}</h3>
        <p className="text-sm text-[#94A3B8] font-medium mb-2">{partner.bonusText}</p>
      </div>

      <div className="shrink-0">
        <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F59E0B] text-[#1C1917] font-semibold text-sm group-hover:bg-[#FBBF24] transition-colors">
          <span>Visitar Operador</span>
          <ArrowUpRight className="h-4 w-4" />
        </div>
        <p className="text-xs text-center text-[#64748B] mt-2">Link de afiliado · T&C · 18+</p>
      </div>
    </a>
  )
}
