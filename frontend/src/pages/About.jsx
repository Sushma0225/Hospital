import React, { useEffect, useState, useRef } from 'react';
import '../styles/About.css';
import API from '../services/api';

function About() {
  const [about, setAbout] = useState(null);
  const sectionsRef = useRef([]);

  useEffect(() => {
    API.get('/about')
      .then(res => setAbout(res.data))
      .catch(err => console.error('Failed to fetch about:', err));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach(el => {
      if (el) observer.observe(el);
    });
  }, [about]);

  const setRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="about">

      {/* Intro Section */}
      <div className="about-intro animate-left" ref={setRefs}>
        <h2>About Us</h2>
        <p>Learn more about our hospital, history, mission, and the services we provide to our community.</p>
      </div>

      {/* Hero Section */}
      {about?.heroImage && (
        <div
          className="hero animate-top"
          style={{ backgroundImage: `url(${about.heroImage})` }}
          ref={setRefs}
        ></div>
      )}

      {/* History Section */}
      <div className="section history animate-right" ref={setRefs}>
        <h2>Our History</h2>
        <p>{about?.history || 'History content not available yet.'}</p>
      </div>

      {/* Mission, Vision, Values */}
      <div className="section colorful-cards">
        <div className="row-mv">
          <div className="card mission animate-left" ref={setRefs}>
            <h3>Our Mission</h3>
            <p>{about?.mission || 'Mission not available.'}</p>
          </div>
          <div className="card vision animate-right" ref={setRefs}>
            <h3>Our Vision</h3>
            <p>{about?.vision || 'Vision not available.'}</p>
          </div>
        </div>

        <div className="card values animate-top" ref={setRefs}>
          <h3>Our Values</h3>
          <ul>
            {about?.values?.length > 0
              ? about.values.map((v, i) => <li key={i}>{v}</li>)
              : <li>Values not set.</li>
            }
          </ul>
        </div>
      </div>

      {/* Facilities Section */}
      <div className="section facilities">
        <h2>Our Facilities & Services</h2>
        <div className="cards">
          {about?.facilities?.length > 0
            ? about.facilities.map((fac, idx) => (
                <div
                  className="card animate-top"
                  key={idx}
                  ref={setRefs}
                  style={{ animationDelay: `${0.2 * idx}s` }}
                >
                  {fac.image && <img src={fac.image} alt={fac.title} />}
                  <h4>{fac.title || 'Facility'}</h4>
                </div>
              ))
            : <div className="card animate-top" ref={setRefs}><h4>No facilities listed.</h4></div>
          }
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="section choose-us animate-bottom" ref={setRefs}>
        <h2>Why Choose Us</h2>
        <p>{about?.whyChooseUs || 'Information not available yet.'}</p>
      </div>

    </div>
  );
}

export default About;
