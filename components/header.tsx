'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

type Social = {
  link: string
  text: string
  icon: string
}

type HeaderProps = {
  data: {
    nickname: string
    socials?: Social[]
  }
}

export default function Header(
{/* { data }: HeaderProps */}
) {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const socials = [
    {
      icon: 'bi bi-twitter-x',
      link: 'a.link',
      text: 'a Text',
    },
    {
      icon: 'bi bi-linkedin',
      link: 'a.link',
      text: 'linkedIn',
    },
    {
      icon: 'bi bi-github',
      link: 'https://www.github.com/ibrahimtajudeen',
      text: 'Github',
    },
    {
      icon: 'bi bi-dribbble',
      link: 'a.link',
      text: 'dribbble',
    },
    {
      icon: 'bi bi-facebook',
      link: 'a.link',
      text: 'facebook',
    },
    {
      icon: 'bi bi-instagram',
      link: 'a.link',
      text: 'instagram',
    },
  ]

  return (
    <header
      id="header"
      className="header d-flex align-items-center top-0 w-screen sticky-top bg-white/80 backdrop-blur-[5px]"
    >
      <div className="container position-relative d-flex align-items-center justify-content-between">

        {/* Logo */}
        <Link
          href="/"
          className="logo d-flex align-items-center me-auto me-xl-0"
        >
          {/* <Image
            src="/img/logo.webp"
            alt="Logo"
            width={40}
            height={40}
            priority
          /> */}
          <h1 className="sitename">Muhammad</h1>
        </Link>

        {/* Navigation */}
        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <Link href="/" className={isActive('/') ? 'active' : ''}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={isActive('/about') ? 'active' : ''}>
                About
              </Link>
            </li>
            <li>
              <Link
                href="/resume"
                className={isActive('/resume') ? 'active' : ''}
              >
                Resume
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className={isActive('/services') ? 'active' : ''}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/portfolio"
                className={isActive('/portfolio') ? 'active' : ''}
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={isActive('/contact') ? 'active' : ''}
              >
                Contact
              </Link>
            </li>
          </ul>

          <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
        </nav>

        {/* Social Links */}
        <div className="header-social-links">
          {socials?.map((v, i) => (
            <a key={i} href={v.link} title={v.text}>
              <i className={v.icon}></i>
            </a>
          ))}
        </div>

      </div>
    </header>
  )
}
