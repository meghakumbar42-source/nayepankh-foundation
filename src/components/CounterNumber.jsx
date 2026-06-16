import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function CounterNumber({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let startTime = null
    const startVal = 0
    const endVal = parseInt(end.toString().replace(/,/g, ''))

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * endVal))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, end, duration])

  const formatNumber = (n) => {
    if (n >= 100000) return `${(n / 100000).toFixed(0)},00,000`
    if (n >= 1000) return n.toLocaleString('en-IN')
    return n.toString()
  }

  return (
    <span ref={ref}>
      {typeof end === 'string' && end.includes(',')
        ? formatNumber(count)
        : count}
      {suffix}
    </span>
  )
}
