import { Star, StarHalf } from "lucide-react"

interface StarRatingProps {
  stars: number
  className?: string
}

export function StarRating({ stars, className = "" }: StarRatingProps) {
  const fullStars = Math.floor(stars)
  const hasHalfStar = stars % 1 !== 0

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
      ))}
      {hasHalfStar && (
        <StarHalf className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
      )}
      {Array.from({ length: 5 - Math.ceil(stars) }).map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-[#44403C]" />
      ))}
    </div>
  )
}
