'use client'

import Script from 'next/script'

export default function Footer() {
  return (
    <>
      {/* Scroll Top */}
      <a
        href="#"
        id="scroll-top"
        className="scroll-top d-flex align-items-center justify-content-center"
      >
        <i className="bi bi-arrow-up-short"></i>
      </a>

      {/* Preloader */}
      {/* <div id="preloader"></div> */}

      {/* Vendor JS Files */}
      <Script
        src="/vendor/bootstrap/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/php-email-form/validate.js"
        strategy="afterInteractive"
      />
      <Script src="/vendor/aos/aos.js" strategy="afterInteractive" />
      <Script
        src="/vendor/typed.js/typed.umd.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/waypoints/noframework.waypoints.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/purecounter/purecounter_vanilla.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/swiper/swiper-bundle.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/imagesloaded/imagesloaded.pkgd.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/isotope-layout/isotope.pkgd.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="/vendor/glightbox/js/glightbox.min.js"
        strategy="afterInteractive"
      />

      {/* Main JS File */}
      <Script src="/js/main.js" strategy="afterInteractive" />
    </>
  )
}
