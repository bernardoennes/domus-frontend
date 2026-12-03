import { useEffect, useRef, useState } from 'react'
import { ThemeContext } from './themeContext.js'
import { textSizeOptions } from './textSizeOptions.js'

const THEME_STORAGE_KEY = 'condominio:theme'
const CONTRAST_STORAGE_KEY = 'condominio:high-contrast'
const TEXT_SIZE_STORAGE_KEY = 'condominio:text-size'
const REDUCE_MOTION_STORAGE_KEY = 'condominio:reduce-motion'
const textSizes = textSizeOptions.map((option) => option.value)

function readStoredValue(key, allowedValues, fallback) {
  try {
    const storedValue = localStorage.getItem(key)
    return allowedValues.includes(storedValue) ? storedValue : fallback
  } catch {
    return fallback
  }
}

function readStoredBoolean(key) {
  return readStoredValue(key, ['true', 'false'], 'false') === 'true'
}

function getSystemTheme() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

function storePreference(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Keep the selected preference active for this page when storage is unavailable.
  }
}

const storedThemeMode = readStoredValue(THEME_STORAGE_KEY, ['system', 'light', 'dark'], 'system')

if (typeof document !== 'undefined') {
  document.documentElement.dataset.theme = storedThemeMode === 'system'
    ? getSystemTheme()
    : storedThemeMode
}

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(storedThemeMode)
  const [theme, setTheme] = useState(() => (
    storedThemeMode === 'system' ? getSystemTheme() : storedThemeMode
  ))
  const [highContrast, setHighContrast] = useState(() => readStoredBoolean(CONTRAST_STORAGE_KEY))
  const [textSize, setTextSize] = useState(() => (
    readStoredValue(TEXT_SIZE_STORAGE_KEY, textSizes, 'default')
  ))
  const [reduceMotion, setReduceMotion] = useState(() => readStoredBoolean(REDUCE_MOTION_STORAGE_KEY))
  const transitionTimer = useRef(0)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
    const applyTheme = () => {
      const nextTheme = themeMode === 'system'
        ? (mediaQuery.matches ? 'light' : 'dark')
        : themeMode

      document.documentElement.dataset.theme = nextTheme
      setTheme(nextTheme)
    }

    applyTheme()
    storePreference(THEME_STORAGE_KEY, themeMode)

    if (themeMode !== 'system') {
      return undefined
    }

    mediaQuery.addEventListener('change', applyTheme)
    return () => mediaQuery.removeEventListener('change', applyTheme)
  }, [themeMode])

  useEffect(() => {
    document.documentElement.dataset.highContrast = String(highContrast)
    storePreference(CONTRAST_STORAGE_KEY, String(highContrast))
  }, [highContrast])

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize
    storePreference(TEXT_SIZE_STORAGE_KEY, textSize)
  }, [textSize])

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion)
    storePreference(REDUCE_MOTION_STORAGE_KEY, String(reduceMotion))
  }, [reduceMotion])

  const toggleTheme = () => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.clearTimeout(transitionTimer.current)
    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, 500)
    setThemeMode(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMode,
        setThemeMode,
        toggleTheme,
        highContrast,
        setHighContrast,
        textSize,
        setTextSize,
        reduceMotion,
        setReduceMotion,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

