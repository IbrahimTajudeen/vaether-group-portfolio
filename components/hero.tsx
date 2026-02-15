'use client'

import { useEffect } from 'react';

type Social = {
  link: string
  text: string
  icon: string
}

type Tag = {
  icon: string
  text: string
}

type HeroProps = {
  data: {
    name: string
    nickname: string
    intro: string
    image: string
    typo: {
      caption: string
      items: string
    }
    socials?: Social[]
    tags: Tag[]
  }
}

export default function Hero({ data }: any) {
// console.log('<=====>: ', ...data)

  // useEffect(() => {
  //   if(Window !== null || Window !== undefined)
  //   {
  //     const selectTyped = document.querySelector(".typed");
  //     if (selectTyped) {
  //       let typed_strings = selectTyped.getAttribute("data-typed-items");
  //       typed_strings = typed_strings.split(",");
  //       new Typed(".typed", {
  //         strings: typed_strings,
  //         loop: true,
  //         typeSpeed: 100,
  //         backSpeed: 50,
  //         backDelay: 2000,
  //       });
  //     }
  //   }
    
  // }, [])

  
  
  return (
    <main className="main">
      {/* Hero Section */}
      <section id="hero" className="hero section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4 align-items-center">
            {/* Left Content */}
            <div className="col-lg-6 order-2 order-lg-1">
              <div className="hero-content">
                <h1 data-aos="fade-up" data-aos-delay="200">
                  Hello, I'm{' '}
                  <span className="highlight">{data.heroData.name}</span>
                </h1>

                <h2 data-aos="fade-up" data-aos-delay="300">
                  {data.heroData.typo.caption}{' '}
                  <span
                    className="typed"
                    data-typed-items={data.heroData.typo.items}
                  ></span>
                </h2>

                <p data-aos="fade-up" data-aos-delay="400">
                  My name is {data.heroData.name} ({data.heroData.nickname}), {data.heroData.intro}
                </p>

                <div
                  className="hero-actions"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <a href="/portfolio" className="btn btn-primary">
                    View My Work
                  </a>
                  <a href="/contact" className="btn btn-outline">
                    Get In Touch
                  </a>
                </div>

                <div
                  className="social-links"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  {data.heroData.socials?.map((v, i) => (
                    <a key={i} className="flex justify-center align-center" href={v.link} title={v.text}>
                      <i className={`${v.icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="col-lg-6 order-1 order-lg-2">
              <div
                className="hero-image"
                data-aos="zoom-in"
                data-aos-delay="300"
              >
                <div className="image-wrapper">
                  <div className="position-relative overflow-hidden rounded-5">
                    <img
                      src={data.heroData.image}
                      alt={data.heroData.name}
                      className="img-fluid"
                    />

                    {/* Overlay */}
                    <div
                      style={{
                        height: '100%',
                        width: '100%',
                        display: 'block',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.603)',
                      }}
                    ></div>
                  </div>

                  {/* Floating Cards */}
                  <div className="floating-elements">
                    <div
                      className="floating-card design"
                      data-aos="fade-left"
                      data-aos-delay="700"
                    >
                      <i className={`bi ${data.heroData.tags[0].icon}`}></i>
                      <span>{data.heroData.tags[0].text}</span>
                    </div>

                    <div
                      className="floating-card code"
                      data-aos="fade-right"
                      data-aos-delay="800"
                    >
                      <i className={`bi ${data.heroData.tags[1].icon}`}></i>
                      <span>{data.heroData.tags[1].text}</span>
                    </div>

                    <div
                      className="floating-card creativity"
                      data-aos="fade-up"
                      data-aos-delay="900"
                    >
                      <i className={`bi ${data.heroData.tags[2].icon}`}></i>
                      <span>{data.heroData.tags[2].text}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /Hero Section */}
    </main>
  )
}
