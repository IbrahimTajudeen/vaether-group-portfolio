'use client'

import AOS from 'aos/dist/aos.js';
import 'aos/dist/aos.css';
import { useEffect } from 'react'


import AboutPage from "@/components/about";
import aboutData from "@/data/about";

export default function Page() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
    AOS.refresh()
  }, [])

  return <AboutPage data={aboutData} />;
}
