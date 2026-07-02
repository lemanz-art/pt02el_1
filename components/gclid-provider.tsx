"use client"

import React from "react"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { setCookie, getCookie } from "@/lib/cookies"

export function GclidProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams()

  useEffect(() => {
    const gclid = searchParams.get("gclid")
    
    if (gclid) {
      // Store gclid in cookie for persistence
      setCookie("gclid", gclid, 90) // 90 days
      
      // Set data attribute on body for easy access
      document.body.setAttribute("data-gclid", gclid)
    } else {
      // Check if we have a stored gclid
      const storedGclid = getCookie("gclid")
      if (storedGclid) {
        document.body.setAttribute("data-gclid", storedGclid)
      }
    }
  }, [searchParams])

  return <>{children}</>
}
