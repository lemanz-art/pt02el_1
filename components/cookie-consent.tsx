"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { X, Settings, Check } from "lucide-react"
import { 
  getConsentPreferences, 
  setConsentPreferences, 
  type ConsentPreferences 
} from "@/lib/cookies"

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [saved, setSaved] = useState(false)
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    analytics: false,
    marketing: false,
    functional: true,
  })

  useEffect(() => {
    const existingConsent = getConsentPreferences()
    if (!existingConsent) {
      setIsVisible(true)
    } else {
      setPreferences(existingConsent)
      // Push to dataLayer for Google Consent Mode V2
      if (typeof window !== "undefined" && (window as unknown as { dataLayer?: unknown[] }).dataLayer) {
        const dataLayer = (window as unknown as { dataLayer: unknown[] }).dataLayer
        dataLayer.push({
          event: "consent_update",
          analytics_storage: existingConsent.analytics ? "granted" : "denied",
          ad_storage: existingConsent.marketing ? "granted" : "denied",
          functionality_storage: existingConsent.functional ? "granted" : "denied",
        })
      }
    }
  }, [])

  const handleAcceptAll = () => {
    const allAccepted: ConsentPreferences = {
      analytics: true,
      marketing: true,
      functional: true,
    }
    setConsentPreferences(allAccepted)
    setPreferences(allAccepted)
    updateGoogleConsent(allAccepted)
    showSavedFeedback()
    setIsVisible(false)
  }

  const handleRejectAll = () => {
    const allRejected: ConsentPreferences = {
      analytics: false,
      marketing: false,
      functional: true,
    }
    setConsentPreferences(allRejected)
    setPreferences(allRejected)
    updateGoogleConsent(allRejected)
    showSavedFeedback()
    setIsVisible(false)
  }

  const handleSavePreferences = () => {
    setConsentPreferences(preferences)
    updateGoogleConsent(preferences)
    showSavedFeedback()
    setShowSettings(false)
    setIsVisible(false)
  }

  const updateGoogleConsent = (prefs: ConsentPreferences) => {
    if (typeof window !== "undefined") {
      const win = window as unknown as { dataLayer?: unknown[] }
      if (!win.dataLayer) {
        win.dataLayer = []
      }
      win.dataLayer.push({
        event: "consent_update",
        analytics_storage: prefs.analytics ? "granted" : "denied",
        ad_storage: prefs.marketing ? "granted" : "denied",
        functionality_storage: prefs.functional ? "granted" : "denied",
      })
    }
  }

  const showSavedFeedback = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!isVisible) return null

  return (
    <>
      {/* Saved feedback toast */}
      {saved && (
        <div className="fixed top-4 right-4 z-[60] flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-3 text-[#1C1917] shadow-lg animate-in fade-in slide-in-from-top-2">
          <Check className="h-5 w-5" />
          <span className="font-medium">Preferências guardadas!</span>
        </div>
      )}

      {/* Cookie banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
        <div className="mx-auto max-w-4xl rounded-2xl bg-[#1C1917] border border-[#44403C]/50 p-6 shadow-2xl">
          {!showSettings ? (
            <>
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-lg font-semibold text-[#F8FAFC]">
                  Utilizamos Cookies
                </h3>
                <button
                  type="button"
                  onClick={() => setIsVisible(false)}
                  className="shrink-0 rounded-lg p-1 text-[#94A3B8] hover:bg-[#292524] transition-colors"
                  aria-label="Fechar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <p className="text-sm text-[#94A3B8] mb-6 leading-relaxed">
                Utilizamos cookies para melhorar a sua experiência no nosso site, analisar o tráfego e 
                personalizar conteúdo. Ao clicar em &quot;Aceitar Todos&quot;, concorda com a utilização de cookies. 
                Pode gerir as suas preferências clicando em &quot;Definições&quot;. Saiba mais na nossa{" "}
                <Link href="/politica-de-privacidade" className="text-[#F59E0B] hover:underline">
                  Política de Privacidade
                </Link>.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="px-6 py-2.5 rounded-lg bg-[#F59E0B] text-[#1C1917] font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Aceitar Todos
                </button>
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className="px-6 py-2.5 rounded-lg bg-[#292524] border border-[#44403C]/50 text-[#F8FAFC] font-medium text-sm hover:border-[#F59E0B] transition-colors"
                >
                  Rejeitar Todos
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[#94A3B8] hover:text-[#F59E0B] text-sm transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  <span>Definições</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-[#F8FAFC]">
                  Preferências de Cookies
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="shrink-0 rounded-lg p-1 text-[#94A3B8] hover:bg-[#292524] transition-colors"
                  aria-label="Voltar"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                {/* Functional - always on */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-[#292524]/50">
                  <div>
                    <h4 className="font-medium text-[#F8FAFC]">Cookies Funcionais</h4>
                    <p className="text-xs text-[#94A3B8]/70 mt-1">
                      Necessários para o funcionamento do site. Não podem ser desativados.
                    </p>
                  </div>
                  <div className="w-12 h-6 rounded-full bg-[#F59E0B] opacity-50 cursor-not-allowed relative">
                    <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-[#F8FAFC]" />
                  </div>
                </div>

                {/* Analytics */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-[#292524]/50">
                  <div>
                    <h4 className="font-medium text-[#F8FAFC]">Cookies Analíticos</h4>
                    <p className="text-xs text-[#94A3B8]/70 mt-1">
                      Ajudam-nos a entender como utiliza o nosso site.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreferences({ ...preferences, analytics: !preferences.analytics })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      preferences.analytics ? "bg-[#F59E0B]" : "bg-[#44403C]"
                    }`}
                    aria-label={preferences.analytics ? "Desativar analytics" : "Ativar analytics"}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-[#F8FAFC] transition-all ${
                        preferences.analytics ? "right-1" : "left-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Marketing */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-[#292524]/50">
                  <div>
                    <h4 className="font-medium text-[#F8FAFC]">Cookies de Marketing</h4>
                    <p className="text-xs text-[#94A3B8]/70 mt-1">
                      Utilizados para apresentar conteúdo relevante.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreferences({ ...preferences, marketing: !preferences.marketing })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      preferences.marketing ? "bg-[#F59E0B]" : "bg-[#44403C]"
                    }`}
                    aria-label={preferences.marketing ? "Desativar marketing" : "Ativar marketing"}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-[#F8FAFC] transition-all ${
                        preferences.marketing ? "right-1" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSavePreferences}
                className="w-full px-6 py-3 rounded-lg bg-[#F59E0B] text-[#1C1917] font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Guardar Preferências
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}
