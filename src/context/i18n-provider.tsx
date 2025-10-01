import { createContext, useContext, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getCookie, setCookie } from '@/lib/cookies'

type Language = 'en' | 'zh'

const LANGUAGE_COOKIE_NAME = 'vite-ui-language'
const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

type I18nProviderProps = {
  children: React.ReactNode
}

type I18nProviderState = {
  language: Language
  setLanguage: (language: Language) => void
}

const initialState: I18nProviderState = {
  language: 'en',
  setLanguage: () => null,
}

const I18nContext = createContext<I18nProviderState>(initialState)

export function I18nProvider({ children, ...props }: I18nProviderProps) {
  const { i18n } = useTranslation()

  // Initialize language from cookie or i18n
  useEffect(() => {
    const savedLanguage = getCookie(LANGUAGE_COOKIE_NAME) as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'zh')) {
      i18n.changeLanguage(savedLanguage)
    }
  }, [i18n])

  const setLanguage = (language: Language) => {
    i18n.changeLanguage(language)
    setCookie(LANGUAGE_COOKIE_NAME, language, LANGUAGE_COOKIE_MAX_AGE)
  }

  const contextValue = {
    language: i18n.language as Language,
    setLanguage,
  }

  return (
    <I18nContext value={contextValue} {...props}>
      {children}
    </I18nContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => {
  const context = useContext(I18nContext)

  if (!context) throw new Error('useI18n must be used within an I18nProvider')

  return context
}
