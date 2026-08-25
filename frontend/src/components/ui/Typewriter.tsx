import { useEffect, useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

/**
 * Digita o texto caractere a caractere. Com uma única string em `texts`,
 * digita uma vez e mantém o texto (cursor continua piscando). Com mais de
 * uma string, digita, aguarda `holdMs`, apaga e passa para a próxima,
 * repetindo em loop. Adaptado do componente "Typewriter" da Originkit,
 * removendo as partes específicas do editor Framer.
 */

const CURSOR_VARIANTS: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.01,
      repeat: Infinity,
      repeatDelay: 0.4,
      repeatType: 'reverse',
    },
  },
}

type TypewriterProps = {
  texts: string[]
  typeSpeedMs?: number
  deleteSpeedMs?: number
  holdMs?: number
  showCursor?: boolean
  cursorChar?: string
  className?: string
  cursorClassName?: string
}

export function Typewriter({
  texts,
  typeSpeedMs = 45,
  deleteSpeedMs = 30,
  holdMs = 1500,
  showCursor = true,
  cursorChar = '_',
  className,
  cursorClassName,
}: TypewriterProps) {
  const prefersReducedMotion = useReducedMotion()

  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [currentTextIndex, setCurrentTextIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) return
    if (texts.length === 0) return

    let timeout: ReturnType<typeof setTimeout> | undefined
    const currentText = texts[currentTextIndex] ?? ''

    if (isDeleting) {
      if (displayText === '') {
        setIsDeleting(false)
        setCurrentTextIndex((prev) => (prev + 1) % texts.length)
        setCurrentIndex(0)
      } else {
        timeout = setTimeout(() => setDisplayText((prev) => prev.slice(0, -1)), deleteSpeedMs)
      }
    } else if (currentIndex < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText((prev) => prev + currentText[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, typeSpeedMs)
    } else if (texts.length > 1) {
      timeout = setTimeout(() => setIsDeleting(true), holdMs)
    }

    return () => {
      if (timeout) clearTimeout(timeout)
    }
  }, [
    currentIndex,
    displayText,
    isDeleting,
    currentTextIndex,
    texts,
    typeSpeedMs,
    deleteSpeedMs,
    holdMs,
    prefersReducedMotion,
  ])

  const renderedText = prefersReducedMotion ? (texts[0] ?? '') : displayText

  return (
    <span className={className}>
      <span aria-hidden="true">
        {renderedText}
        {showCursor && (
          <motion.span
            className={cursorClassName}
            variants={prefersReducedMotion ? undefined : CURSOR_VARIANTS}
            initial="initial"
            animate="animate"
          >
            {cursorChar}
          </motion.span>
        )}
      </span>
      <span className="sr-only">{texts.join(' ')}</span>
    </span>
  )
}
