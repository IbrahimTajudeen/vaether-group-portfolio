"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage({ data }) {
  return (
    <main className="main">
      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="about section">
        <div className="container section-title" data-aos="fade-up">
          <h2>About</h2>
          <p>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          {/* Intro + Photo */}
          <div className="row align-items-center justify-content-between gy-5 mb-5">
            <div
              className="col-lg-7"
              data-aos="fade-right"
              data-aos-delay="150"
            >
              <div className="intro-content">
                <span className="eyebrow">Hello there</span>
                <h2 className="headline">
                  Hi, I'm {data?.name} - {data?.punch_line}
                </h2>
                <p className="lead">{data?.full_intro}</p>
                <p>{data?.goal}</p>

                <div className="cta-group">
                  <Link href="/portfolio" className="btn-ghost">
                    View My Work <i className="bi bi-arrow-up-right"></i>
                  </Link>

                  <a
                    href="/data/download"
                    download="curriculum-vitea.pdf"
                    className="link-underline"
                  >
                    Download Resume <i className="bi bi-download"></i>
                  </a>
                </div>
              </div>
            </div>

            <div
              className="col-lg-5"
              data-aos="zoom-in"
              data-aos-delay="250"
            >
              <figure className="profile-figure text-center text-lg-end">
                <Image
                  src={data?.image}
                  alt={data?.name}
                  width={500}
                  height={500}
                  className="img-fluid profile-photo"
                />
              </figure>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="mb-5">
            <div className="row g-4">
              {data?.craft?.map((v, i) => (
                <div
                  key={i}
                  className="col-6 col-md-4 col-lg-3"
                  data-aos="fade-up"
                >
                  <div className="skill-item">
                    <i className={v.icon}></i>
                    <h3>{v.text}</h3>
                    <p>{v.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Journey */}
          <div className="mb-5">
            <div className="row g-4">
              {data?.journey?.map((v, i) => (
                <div key={i} className="col-md-6 col-lg-3">
                  <article className="timeline-item">
                    <span className="dot"></span>
                    <time>{v.year}</time>
                    <h4>{v.title}</h4>
                    <p>{v.note}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <blockquote className="personal-quote text-center mb-5">
            <p>
              "Building clean and meaningful experiences through thoughtful
              code and quiet design."
            </p>
          </blockquote>

          {/* Fun Facts */}
          <div className="row g-3 justify-content-center">
            {data?.hobby?.map((v, i) => (
              <div key={i} className="col-6 col-md-3 col-lg-2">
                <div className="fact-pill">
                  <i className={v.icon}></i>
                  <span>{v.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}
      <section id="skills" className="skills section">
        <div className="container section-title">
          <h2>Skills</h2>
          <p>{data?.skills?.caption}</p>
        </div>

        <div className="container">
          <div className="row g-4">
            {data?.skills?.skill_set?.map((v, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="skill-box">
                  <h3>{v.title}</h3>
                  <p>{v.note}</p>
                  <span className="text-end d-block">
                    {v.progress}%
                  </span>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${v.progress}%` }}
                      aria-valuenow={v.progress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section id="stats" className="stats section dark-background">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4">
              <div className="avatars d-flex align-items-center">
                {data?.image_stack?.map((v, i) => (
                  <Image
                    key={i}
                    src={v}
                    alt="avatar"
                    width={50}
                    height={50}
                    className="rounded-circle"
                  />
                ))}
              </div>
            </div>

            <div className="col-lg-8">
              <div className="row counters">
                {data?.stats?.map((v, i) => (
                  <div key={i} className="col-md-4">
                    <h2>
                      {v.amount}
                      {v.symbol}
                    </h2>
                    <p>{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="testimonials section">
        <div className="container section-title">
          <h2>Testimonials</h2>
          <p>{data?.testmonial_caption}</p>
        </div>

        <div className="container">
          <div className="row g-4">
            {data?.testimonials?.map((v, i) => (
              <div key={i} className="col-lg-6">
                <div className="testimonial-item p-4 shadow-sm">
                  <p>
                    <i className="bi bi-quote"></i> {v.text}
                  </p>
                  <h5>{v.name}</h5>
                  <small>{v.position}</small>
                  <div>
                    {Array.from({ length: v.stars }).map((_, i) => (
                      <i key={i} className="bi bi-star-fill"></i>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
