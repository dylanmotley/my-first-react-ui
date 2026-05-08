import './App.css'

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Butler County Young Republicans home">
          <div className="brand-mark" aria-hidden="true">
            <div className="brand-stars">
              <span>*</span>
              <span>*</span>
              <span>*</span>
            </div>
            <div className="brand-stripe"></div>
          </div>

          <div className="brand-text">
            <span>Butler County</span>
            <strong>Young</strong>
            <span>Republicans</span>
          </div>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#events">Events</a>
          <a href="#board">Meet Your Board</a>
          <a href="#about">About Us</a>
          <a href="#get-involved">Get Involved</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-button" href="#join">
          Join Us
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-overlay">
            <div className="hero-content">
              <p className="eyebrow">Butler County, Ohio</p>
              <h1>The Future is Conservative</h1>
              <span className="section-rule"></span>
              <p className="hero-copy">
                Butler County Young Republicans is the official organization for
                conservative students and young professionals in Butler County,
                Ohio.
              </p>

              <div className="hero-actions">
                <a className="button primary-button" href="#join">
                  Join Us
                </a>
                <a className="button secondary-button" href="#about">
                  Learn More
                </a>
              </div>
            </div>

            <div className="courthouse-card" aria-hidden="true">
              <div className="courthouse-tower">
                <span></span>
              </div>
              <div className="courthouse-roof"></div>
              <div className="courthouse-body">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-section" aria-label="Organization highlights">
          <article className="feature-card">
            <div className="feature-icon blue-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" role="img">
                <circle cx="18" cy="18" r="7"></circle>
                <circle cx="31" cy="19" r="6"></circle>
                <path d="M8 38c1.5-8 6.2-12 14-12s12.5 4 14 12"></path>
                <path d="M25 28c5.8.3 9.5 3.6 11 10"></path>
              </svg>
            </div>
            <div>
              <h2>Get Connected</h2>
              <p>Meet like-minded conservatives and grow your network.</p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon red-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" role="img">
                <rect x="11" y="15" width="26" height="24" rx="3"></rect>
                <path d="M11 22h26"></path>
                <path d="M18 10v8"></path>
                <path d="M30 10v8"></path>
                <path d="M18 28h3"></path>
                <path d="M24 28h3"></path>
                <path d="M30 28h3"></path>
                <path d="M18 34h3"></path>
                <path d="M24 34h3"></path>
              </svg>
            </div>
            <div>
              <h2>Attend Events</h2>
              <p>Join us for events, speakers, and community outreach.</p>
            </div>
          </article>

          <article className="feature-card">
            <div className="feature-icon blue-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" role="img">
                <path d="M14 29h-3a5 5 0 0 1 0-10h3"></path>
                <path d="M14 19l21-8v26l-21-8z"></path>
                <path d="M18 30l3 8h5l-3-7"></path>
                <path d="M38 20a7 7 0 0 1 0 8"></path>
              </svg>
            </div>
            <div>
              <h2>Make an Impact</h2>
              <p>Make your voice heard and help shape our future.</p>
            </div>
          </article>
        </section>

        <section className="content-grid">
          <section className="events-section" id="events">
            <h2 className="section-title">Upcoming Events</h2>
            <span className="section-rule small-rule"></span>

            <article className="event-card">
              <div className="event-date">
                <span>Jun</span>
                <strong>12</strong>
                <span>Thu</span>
              </div>

              <div className="event-details">
                <h3>Monthly Meeting</h3>
                <p>
                  <svg className="detail-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 7v6l4 2"></path>
                  </svg>
                  7:00 PM
                </p>
              </div>

              <div className="event-location">
                <p>
                  <svg className="detail-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s7-5.2 7-12a7 7 0 0 0-14 0c0 6.8 7 12 7 12z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  The Heritage Room
                </p>
                <p>Hamilton, OH</p>
              </div>

              <a className="event-arrow" href="#events" aria-label="View Monthly Meeting">
                &gt;
              </a>
            </article>

            <a className="button outline-button" href="#events">
              View All Events
            </a>
          </section>

          <section className="news-section" id="about">
            <h2 className="section-title">Latest News</h2>
            <span className="section-rule small-rule"></span>

            <article className="news-card">
              <div className="flag-image" aria-label="American flag against a blue sky">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="news-details">
                <h3>2024 Election Recap</h3>
                <p>
                  Thank you to everyone who got involved this election season.
                  Your efforts made a difference!
                </p>
                <a href="#news">Read More &gt;</a>
              </div>
            </article>
          </section>
        </section>

        <section className="cta-section" id="join">
          <div>
            <h2>Join the Movement</h2>
            <p>Stand up for conservative values and be part of something bigger.</p>
          </div>

          <a className="button primary-button" href="#join">
            Join Today
          </a>
        </section>
      </main>
    </div>
  )
}

export default App
