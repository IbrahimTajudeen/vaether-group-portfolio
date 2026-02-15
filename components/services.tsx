'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Link from 'next/link';

export default function ServicesSection({ data }) {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <main className="main">
      {/* Services Section */}
      <section id="services" className="services section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Services</h2>
          <p>{data?.caption}</p>
        </div>
        {/* End Section Title */}

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-center g-5">
            {data?.services?.map((v, index) => (
              <div
                className="col-md-6"
                data-aos="fade-right"
                data-aos-delay="100"
                key={index}
              >
                <div className="service-item">
                  <div className="service-icon">
                    <i className={v.icon}></i>
                  </div>

                  <div className="service-content">
                    <h3>{v.title}</h3>
                    <p>{v.note}</p>

                    <Link
                      href={`/service-details/${v.service_id}`}
                      className="service-link"
                    >
                      <span>Learn More</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {/* End Service Item */}
          </div>
        </div>
      </section>
      {/* /Services Section */}
    </main>
  );
}
