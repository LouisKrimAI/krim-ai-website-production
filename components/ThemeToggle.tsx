'use client'

/**
 * ThemeToggle — one button, light ⇄ dark.
 *
 * A first-time visitor follows their OS setting; the first click writes an
 * explicit preference that then wins everywhere. (A three-way segmented control
 * was built first and thrown away: 120px of header chrome, and each segment
 * came in under the 44px tap floor.)
 *
 * HYDRATION SAFETY IS THE WHOLE DESIGN. The server cannot know a visitor's
 * theme, so nothing here renders differently on the server than in the client's
 * first pass:
 *   · both icons always render — CSS shows the right one from the <html>
 *     attribute, so there is no "current icon" that could mismatch;
 *   · the accessible name is static, so it cannot differ either;
 *   · `aria-checked` starts at a fixed value and is corrected in an effect.
 * There is no `mounted &&` gate and no read of localStorage or matchMedia
 * during render — that pattern is exactly what produced React #418 in this repo
 * via useReducedMotion.
 *
 * Because the pre-paint script in app/layout.tsx has already set the attribute,
 * the button looks correct at 0ms, before hydration.
 */

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'krim-theme'
type Theme = 'light' | 'dark'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function setMeta(theme: Theme) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#F2F5F9' : '#09090C')
}

/** Writes the DOM directly. Deliberately outside React: no provider, no context,
 *  so a theme change never re-renders the tree — which is what stops
 *  framer-motion replaying every entrance mid-scroll. */
function paint(theme: Theme, pref: 'system' | Theme) {
  const root = document.documentElement
  root.setAttribute('data-theme-switching', '')
  root.setAttribute('data-theme', theme)
  root.setAttribute('data-theme-pref', pref)
  root.style.colorScheme = theme
  setMeta(theme)
  // two frames: long enough for the new colours to commit, short enough that
  // nothing visible is held back
  requestAnimationFrame(() =>
    requestAnimationFrame(() => root.removeAttribute('data-theme-switching')),
  )
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  // a fixed starting value, corrected after mount — never read from the DOM
  // during render
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const read = () => setIsDark(document.documentElement.getAttribute('data-theme') !== 'light')
    read()
    setMeta(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')

    // follow the OS only while the visitor has not chosen for themselves
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onSystem = () => {
      if (document.documentElement.getAttribute('data-theme-pref') !== 'system') return
      paint(systemTheme(), 'system')
      read()
    }
    mq.addEventListener('change', onSystem)

    // back/forward cache restores the old DOM — re-resolve on the way back in
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) read()
    }
    window.addEventListener('pageshow', onShow)

    // another tab changed the preference
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      const v = e.newValue
      const pref = v === 'light' || v === 'dark' ? v : 'system'
      paint(pref === 'system' ? systemTheme() : pref, pref)
      read()
    }
    window.addEventListener('storage', onStorage)

    return () => {
      mq.removeEventListener('change', onSystem)
      window.removeEventListener('pageshow', onShow)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    paint(next, next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage can be blocked; the theme still applies to this page */
    }
    setIsDark(next === 'dark')
  }, [])

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      // static, so the accessible name cannot differ between server and client
      aria-label="Dark theme"
      title="Switch between light and dark"
      data-theme-toggle
      onClick={toggle}
      className={`grid h-11 w-11 place-items-center rounded-full text-ink-3 transition-colors duration-fast hover:text-ink focus-visible:text-ink ${className}`}
    >
      {/* Both render; globals.css shows one per [data-theme]. The icon names the
          theme you will GET, which is the convention people expect from a switch. */}
      <svg data-theme-icon="to-light" width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle cx="8" cy="8" r="3.1" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M8 1.4v1.5M8 13.1v1.5M14.6 8h-1.5M2.9 8H1.4M12.67 3.33l-1.06 1.06M4.39 11.61l-1.06 1.06M12.67 12.67l-1.06-1.06M4.39 4.39L3.33 3.33"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <svg data-theme-icon="to-dark" width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M13.4 9.65A5.6 5.6 0 016.35 2.6a5.6 5.6 0 107.05 7.05z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
