'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function ResumeSection({ data }) {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <main className="main">
      {/* Resume Section */}
      <section id="resume" className="resume section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Resume</h2>
          <p>
            From concept to deployment, I provide end-to-end solutions. Reliable,
            secure, and tailored to your needs.
          </p>
        </div>
        {/* End Section Title */}

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row">
            <div className="col-lg-6">
              {/* Education Section */}
              <div className="resume-item" data-aos="fade-up">
                <h3 className="resume-title">Education</h3>

                <div className="resume-content">
                  <article className="education-item">
                    <h4>Diploma in Computer Programming and Utlizations</h4>
                    <h5>2019 - 2020</h5>
                    <p className="institution">
                      <em>Notion Computer Institute</em>
                    </p>
                    <p>
                      Learning the basics of computer programming, and building
                      desktop app with C#
                    </p>
                  </article>

                  <article className="education-item">
                    <h4>Secondary School Certificate</h4>
                    <h5>2016 - 2019</h5>
                    <p className="institution">
                      <em>Government Secondary School</em>
                    </p>
                    <p>Graduate with O&apos;Level Certificate</p>
                  </article>

                  <article className="education-item">
                    <h4>Primary School Leaving Certificate</h4>
                    <h5>2008 - 2012</h5>
                    <p className="institution">
                      <em>Research Model Nursery & Primary School</em>
                    </p>
                  </article>
                </div>
              </div>
              {/* End Education Section */}

             

              {/* Professional Skills Section */}
              <div className="resume-item skills-animation" data-aos="fade-up">
                <h3 className="resume-title">Professional Skills</h3>

                <div className="resume-content">
                  {data?.pro_skills?.map((v, index) => (
                    <div className="skill-item" key={index}>
                      <h4>{v.title}</h4>
                      <div className="progress">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          aria-valuenow={v.percent}
                          aria-valuemin="0"
                          aria-valuemax="100"
                          style={{ width: `${v.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* End Professional Skills Section */}
            </div>

            <div className="col-lg-6">
              {/* Experience Section */}
              <div
                className="resume-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h3 className="resume-title">Professional Experience</h3>

                <div className="resume-content">
                  {data?.pro_exp?.map((v, index) => (
                    <article className="experience-item" key={index}>
                      <h4>{v.title}</h4>
                      <h5>{v.year}</h5>
                      <p className="company">
                        <em>{v.place}</em>
                      </p>
                      <ul>
                        {v.roles.map((role, i) => (
                          <li key={i}>{role}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
              {/* End Experience Section */}
            </div>
          </div>
        </div>
      </section>
      {/* /Resume Section */}
    </main>
  );
}
