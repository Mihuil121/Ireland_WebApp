'use client'
import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { showBlock } from '../Store/slices/scrollSlice'
import { RootState } from '../Store/store'
import { motion } from 'framer-motion'

interface ScrollAnimatedProps {
  id: string
  children: React.ReactNode
}

const ScrollAnimated: React.FC<ScrollAnimatedProps> = ({ id, children }) => {
  const ref = useRef<HTMLDivElement>(null)
  const dispatch = useDispatch()
  const isVisible = useSelector((state: RootState) => state.scroll.blocks[id])

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          dispatch(showBlock(id))
          observer.disconnect()
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [id, dispatch])

  return (
    <div ref={ref} style={{ width: '100%' }}>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default ScrollAnimated
