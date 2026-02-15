'use client'

import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react'


import Hero from '@/components/hero'
import heroData from '@/data/hero'

export default function HomePage() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
    AOS.refresh()
  }, [])
  return <Hero data={{...heroData}} />
}
