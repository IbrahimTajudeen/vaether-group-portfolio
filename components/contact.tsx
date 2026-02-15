'use client';

import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function ContactSection({ data }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    loading: false,
    error: '',
    success: false,
  });

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-in-out',
    });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMail = async () => {
    try {
      setStatus({ loading: true, error: '', success: false });

      // TODO: Hook this to your API route or email service
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus({ loading: false, error: '', success: true });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        loading: false,
        error: 'Something went wrong. Please try again.',
        success: false,
      });
    }
  };

  return (
    <main className="main">
      {/* Contact Section */}
      <section id="contact" className="contact section">
        {/* Section Title */}
        <div className="container section-title" data-aos="fade-up">
          <h2>Contact</h2>
          <p>
            Let’s transform ideas into real, scalable systems. Send me a message,
            and together we’ll bring your project to life with precision,
            creativity, and clean engineering.
          </p>
        </div>
        {/* End Section Title */}

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row g-4 g-lg-5">
            {/* Contact Info */}
            <div className="col-lg-5">
              <div className="info-box" data-aos="fade-up" data-aos-delay="200">
                <h3>Contact Info</h3>
                <p>{data?.caption}</p>

                {data?.info?.map((v, index) => (
                  <div
                    className="info-item"
                    data-aos="fade-up"
                    data-aos-delay="300"
                    key={index}
                  >
                    <div className="icon-box">
                      <i className={v.icon}></i>
                    </div>
                    <div className="content">
                      <h4>{v.title}</h4>
                      <p>{v.line1}</p>
                      <p>{v.line2}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="contact-form" data-aos="fade-up" data-aos-delay="300">
                <h3>Get In Touch</h3>
                <p>Your Next Project Starts With a Message.</p>

                <div
                  className="php-email-form"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control"
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <textarea
                        className="form-control"
                        name="message"
                        rows="6"
                        placeholder="Message"
                        value={form.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 text-center">
                      {status.loading && (
                        <div className="loading">Loading</div>
                      )}
                      {status.error && (
                        <div className="error-message">{status.error}</div>
                      )}
                      {status.success && (
                        <div className="sent-message">
                          Your message has been sent. Thank you!
                        </div>
                      )}

                      <button
                        type="button"
                        className="rounded"
                        onClick={sendMail}
                        style={{
                          border: '1px solid var(--fore-btn-color)',
                          color: 'var(--fore-btn-color)',
                          padding: '5px 10px',
                          transitionDuration: '.2s',
                          backgroundColor:
                            'var(--background-color-transparent)',
                        }}
                        disabled={status.loading}
                      >
                        {status.loading ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* End Contact Form */}
          </div>
        </div>
      </section>
      {/* /Contact Section */}
    </main>
  );
}
