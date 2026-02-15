'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function PortfolioSection({ data }) {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <main className="main">
      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Portfolio</h2>
          <p>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit. Sed ut perspiciatis unde omnis iste natus error sit
            voluptatem accusantium doloremque laudantium totam rem aperiam
          </p>
        </div>
        {/* End Section Title */}

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div
            className="isotope-layout"
            data-default-filter="*"
            data-layout="masonry"
            data-sort="original-order"
          >
            {/* Portfolio Filters */}
            <ul
              className="portfolio-filters isotope-filters"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <li data-filter="*" className="filter-active">
                All
              </li>
              <li data-filter=".filter-api">APIs</li>
              <li data-filter=".filter-compiler">Compiler</li>
              <li data-filter=".filter-fullstack">Full Stack Apps</li>
              <li data-filter=".filter-dev-tools">Dev Tools</li>
              <li data-filter=".filter-project">Personal Project</li>
              <li data-filter=".filter-health">Health</li>
              <li data-filter=".filter-frontend">Frontend</li>
              <li data-filter=".filter-backend">Backend</li>
              <li data-filter=".filter-auth">Auth</li>
            </ul>
            {/* End Portfolio Filters */}

            {/* Portfolio Items */}
            <div
              className="row gy-4 isotope-container"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              {data?.projects?.map((i, index) => (
                <div
                  key={index}
                  className={`col-lg-4 col-md-6 portfolio-item isotope-item ${i.category}`}
                >
                  <div className="portfolio-card">
                    <div className="portfolio-img">
                      <img
                        src={i.image}
                        alt={i.title}
                        className="img-fluid"
                      />

                      <div className="portfolio-overlay">
                        <a
                          href={i.image}
                          className="glightbox portfolio-lightbox"
                        >
                          <i className="bi bi-plus"></i>
                        </a>

                        <a
                          href={i.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-details-link"
                        >
                          <i className="bi bi-link"></i>
                        </a>
                      </div>
                    </div>

                    <div className="portfolio-info">
                      <h4>{i.title}</h4>
                      <p>{i.note}</p>

                      <div className="portfolio-tags">
                        {i.tags.map((tag, tIndex) => (
                          <span key={tIndex}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* End Portfolio Items Container */}
          </div>

          <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="400">
            <a href="#portfolio" className="btn btn-primary">
              View All Case Studies
            </a>
          </div>
        </div>
      </section>
      {/* /Portfolio Section */}
    </main>
  );
}
