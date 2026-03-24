import { motion } from 'framer-motion'

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  stagger = false,
  amount = 0.15,
  ...props
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={stagger ? staggerContainerVariants : fadeUpVariants}
      transition={delay ? { delay } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedItem({ children, className = '', ...props }) {
  return (
    <motion.div className={className} variants={fadeUpVariants} {...props}>
      {children}
    </motion.div>
  )
}
