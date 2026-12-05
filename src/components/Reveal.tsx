import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
  /** Render as a list item so it can sit directly inside <ul>/<ol>. */
  as?: 'div' | 'li'
}

/** Fade-up on scroll. Renders without the entrance when reduced motion is preferred. */
export function Reveal({ delay = 0, y = 28, as = 'div', children, ...rest }: RevealProps) {
  const reduce = useReducedMotion()
  const motionProps = {
    initial: reduce ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -12% 0px' },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  }
  if (as === 'li') {
    return (
      <motion.li {...motionProps} {...(rest as HTMLMotionProps<'li'>)}>
        {children}
      </motion.li>
    )
  }
  return (
    <motion.div {...motionProps} {...rest}>
      {children}
    </motion.div>
  )
}
