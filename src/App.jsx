import { useState } from 'react'
import logo from './assets/bcyrslogo.jpg'
import {
  boardMembers,
  events,
  involvementOptions,
  missionBullets,
} from './data/siteContent'
import './App.css'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Events' },
  { id: 'board', label: 'Meet Your Board' },
  { id: 'about', label: 'About Us' },
  { id: 'involved', label: 'Get Involved' },
  { id: 'contact', label: 'Contact' },
]

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  function changePage(page) {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <SiteHeader currentPage={currentPage} onNavigate={changePage} />

      <main>
        {currentPage === 'home' && <HomePage onNavigate={changePage} />}
        {currentPage === 'events' && <EventsPage />}
        {currentPage === 'board' && <BoardPage onNavigate={changePage} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'involved' && <GetInvolvedPage onNavigate={changePage} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'join' && <JoinPage />}
        {currentPage === 'news' && <NewsPage onNavigate={changePage} />}
      </main>

      <SiteFooter />
    </div>
  )
}

function SiteHeader({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <button
        className="brand"
        type="button"
        onClick={() => onNavigate('home')}
        aria-label="Butler County Young Republicans home"
      >
        <img src={logo} alt="" />
        <span>
          <strong className="brand-county">Butler County</strong>
          <b className="brand-young">Young</b>
          <strong className="brand-republicans">Republicans</strong>
        </span>
      </button>

      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            className={currentPage === item.id ? 'active' : ''}
            type="button"
            key={item.id}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="header-button" type="button" onClick={() => onNavigate('join')}>
        Join Us
      </button>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>Butler County Young Republicans</p>
      <div className="footer-socials" aria-label="Social media links">
        <a href="https://www.facebook.com/share/g/1E4YuRfNe8/" aria-label="Facebook">
          <Icon name="facebook" />
        </a>
        <a href="http://instagram.com/bcohyrs/" aria-label="Instagram">
          <Icon name="instagram" />
        </a>
      </div>
    </footer>
  )
}

function HomePage({ onNavigate }) {
  return (
    <>
      <section className="home-hero">
        <div className="hero-inner">
          <div className="hero-copy-block">
            <h1>The Future is Conservative</h1>
            <span className="section-rule"></span>
            <p>
              Butler County Young Republicans is the official organization for
              conservative students and young professionals in Butler County, Ohio.
            </p>

            <div className="hero-actions">
              <button className="button primary-button" type="button" onClick={() => onNavigate('join')}>
                Join Us
              </button>
              <button className="button secondary-button" type="button" onClick={() => onNavigate('about')}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-section" aria-label="Organization highlights">
        <FeatureCard icon="people" title="Get Connected">
          Meet like-minded conservatives and grow your network.
        </FeatureCard>
        <FeatureCard icon="calendar" title="Attend Events" accent>
          Join us for events, speakers, and community outreach.
        </FeatureCard>
        <FeatureCard icon="megaphone" title="Make an Impact">
          Make your voice heard and help shape our future.
        </FeatureCard>
      </section>

      <section className="home-content-grid">
        <section>
          <SectionHeading>Upcoming Events</SectionHeading>
          <EventCard event={events[0]} compact />
          <button className="button outline-button" type="button" onClick={() => onNavigate('events')}>
            View All Events
          </button>
        </section>

        <section>
          <SectionHeading>Latest News</SectionHeading>
          <article className="news-card">
            <FlagImage />
            <div>
              <h3>2024 Election Recap</h3>
              <p>
                Thank you to everyone who got involved this election season. Your
                efforts made a difference!
              </p>
              <button className="text-link" type="button" onClick={() => onNavigate('news')}>
                Read More &gt;
              </button>
            </div>
          </article>
        </section>
      </section>

      <section className="cta-section">
        <div>
          <h2>Join the Movement</h2>
          <p>Stand up for conservative values and be part of something bigger.</p>
        </div>
        <button className="button primary-button" type="button" onClick={() => onNavigate('join')}>
          Join Today
        </button>
      </section>
    </>
  )
}

function EventsPage() {
  return (
    <>
      <PageHero
        title="Events"
        description="Join us at our upcoming events and be part of the conservative movement in Butler County."
        variant="crowd"
      />

      <section className="page-section event-list">
        {events.map((event) => (
          <EventCard event={event} key={`${event.month}-${event.day}-${event.title}`} />
        ))}
      </section>
    </>
  )
}

function NewsPage({ onNavigate }) {
  return (
    <>
      <PageHero
        title="2024 Election Recap"
        description="A look back at the work, momentum, and community engagement from this election season."
        variant="crowd"
      />

      <article className="page-section news-article">
        <FlagImage />
        <div>
          <p className="article-date">Latest News</p>
          <h2>Thank You to Everyone Who Got Involved</h2>
          <p>
            This election season showed what can happen when young conservatives
            organize, volunteer, and show up for their community. From attending
            events to knocking doors, making calls, sharing information, and
            encouraging friends and neighbors to vote, every effort helped build
            momentum across Butler County.
          </p>
          <p>
            We are grateful for the members, candidates, volunteers, and local
            leaders who invested their time and energy into advancing conservative
            principles. The work does not end after Election Day. We will continue
            creating opportunities for young people to learn, lead, serve, and
            stay connected.
          </p>
          <p>
            Thank you for being part of this movement. We are excited for what
            comes next and look forward to seeing you at an upcoming meeting,
            social, or service opportunity.
          </p>

          <button className="button outline-button" type="button" onClick={() => onNavigate('home')}>
            Back Home
          </button>
        </div>
      </article>
    </>
  )
}

function BoardPage({ onNavigate }) {
  return (
    <>
      <PageHero
        title="Meet Your Board"
        description="Dedicated leaders working to promote conservative values and empower the next generation."
        variant="courthouse"
      />

      <section className="page-section board-grid">
        {boardMembers.map((member) => (
          <article className="board-card" key={member.name}>
            <div className="avatar" aria-hidden="true">
              {member.initials}
            </div>
            <div>
              <h2>{member.name}</h2>
              <p>{member.role}</p>
              <div className="social-row" aria-label={`${member.name} contact links`}>
                <span>@</span>
                <span>in</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="board-cta">
        <Icon name="car" />
        <h2>Interested in Joining the Board?</h2>
        <p>We are always looking for passionate conservatives to get involved in leadership.</p>
        <button className="button outline-button" type="button" onClick={() => onNavigate('involved')}>
          Get Involved
        </button>
      </section>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        description="Empowering young conservatives to lead, serve, and make a difference."
        variant="courthouse"
      />

      <section className="page-section about-layout">
        <div className="about-copy">
          <h2>Our Mission</h2>
          <p>
            The Butler County Young Republicans exists to engage young people in
            the political process, promote conservative principles, and develop
            the next generation of leaders.
          </p>

          <h2>Our Vision</h2>
          <p>
            We envision a future where limited government, free markets, and
            individual liberty create opportunity for all. We are committed to
            building a stronger conservative movement in Butler County and beyond.
          </p>

          <h2>What We Do</h2>
          <ul className="check-list">
            {missionBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <FlagPanel />
      </section>
    </>
  )
}

function GetInvolvedPage({ onNavigate }) {
  return (
    <>
      <PageHero
        title="Get Involved"
        description="There are many ways to make an impact and help grow our conservative movement."
        variant="crowd"
      />

      <section className="page-section involved-grid">
        {involvementOptions.map((option) => (
          <article className="involved-card" key={option.title}>
            <div className="circle-icon">
              <Icon name={option.icon} />
            </div>
            <h2>{option.title}</h2>
            <p>{option.description}</p>
            <button
              className="button outline-button"
              type="button"
              onClick={() => onNavigate(option.title === 'Attend Events' ? 'events' : 'join')}
            >
              {option.button}
            </button>
          </article>
        ))}
      </section>
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="We would love to hear from you! Reach out with any questions or inquiries."
        variant="courthouse"
      />

      <section className="page-section contact-layout">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <ContactItem icon="mail" label="Email">info@butlercountyyoungrepublicans.com</ContactItem>
          <ContactItem icon="pin" label="Location">Butler County, Ohio</ContactItem>
        </div>

        <form className="contact-form">
          <h2>Send Us a Message</h2>
          <div className="form-row">
            <input type="text" placeholder="Name" aria-label="Name" />
            <input type="email" placeholder="Email" aria-label="Email" />
          </div>
          <input type="text" placeholder="Subject" aria-label="Subject" />
          <textarea placeholder="Message" aria-label="Message"></textarea>
          <button className="button primary-button" type="submit">
            Send Message
          </button>
        </form>
      </section>
    </>
  )
}

function JoinPage() {
  return (
    <>
      <PageHero
        title="Join Us"
        description="Become a member and help build a stronger conservative future in Butler County."
        variant="crowd"
      />

      <section className="page-section join-layout">
        <form className="join-form">
          <div className="form-row">
            <input type="text" placeholder="First Name" aria-label="First name" />
            <input type="text" placeholder="Last Name" aria-label="Last name" />
          </div>
          <input type="email" placeholder="Email Address" aria-label="Email address" />
          <input type="tel" placeholder="Phone Number" aria-label="Phone number" />
          <input type="text" placeholder="College / Employer (Optional)" aria-label="College or employer" />

          <fieldset>
            <legend>I am a...</legend>
            <label>
              <input type="radio" name="memberType" /> Student
            </label>
            <label>
              <input type="radio" name="memberType" /> Young Professional
            </label>
            <label>
              <input type="radio" name="memberType" /> Other
            </label>
          </fieldset>

          <label className="terms-row">
            <input type="checkbox" />
            I agree to the terms and privacy policy.
          </label>

          <button className="button primary-button" type="submit">
            Submit Application
          </button>

          <p className="form-note">
            By submitting this form, you will be added to our email list and
            receive updates about events and opportunities.
          </p>
        </form>
      </section>
    </>
  )
}

function PageHero({ title, description, variant }) {
  return (
    <section className={`page-hero ${variant}`}>
      <div>
        <h1>{title}</h1>
        <span className="section-rule"></span>
        <p>{description}</p>
      </div>
      {variant === 'courthouse' && <CourthouseArt />}
    </section>
  )
}

function SectionHeading({ children }) {
  return (
    <>
      <h2 className="section-title">{children}</h2>
      <span className="section-rule small-rule"></span>
    </>
  )
}

function FeatureCard({ icon, title, accent, children }) {
  return (
    <article className="feature-card">
      <div className={`feature-icon ${accent ? 'red-icon' : 'blue-icon'}`}>
        <Icon name={icon} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </article>
  )
}

function EventCard({ event, compact }) {
  return (
    <article className={`event-card ${compact ? 'compact' : ''}`}>
      <div className="event-date">
        <span>{event.month}</span>
        <strong>{event.day}</strong>
        <span>{event.weekday}</span>
      </div>

      <div className="event-details">
        <h3>{event.title}</h3>
        <p>
          <Icon name="clock" />
          {event.time}
        </p>
      </div>

      <div className="event-location">
        <p>
          <Icon name="pin" />
          {event.location}
        </p>
        <p>{event.city}</p>
      </div>

      {!compact && <p className="event-description">{event.description}</p>}

    </article>
  )
}

function ContactItem({ icon, label, children }) {
  return (
    <div className="contact-item">
      <Icon name={icon} />
      <div>
        <strong>{label}</strong>
        <p>{children}</p>
      </div>
    </div>
  )
}

function CourthouseArt() {
  return (
    <div className="courthouse-art" aria-hidden="true">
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
  )
}

function FlagImage() {
  return (
    <div className="flag-image" aria-label="American flag against a blue sky">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  )
}

function FlagPanel() {
  return (
    <div className="flag-panel" aria-label="American flag on a flagpole">
      <div className="flag-pole"></div>
      <FlagImage />
    </div>
  )
}

function Icon({ name }) {
  if (name === 'people') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="18" cy="18" r="7"></circle>
        <circle cx="31" cy="19" r="6"></circle>
        <path d="M8 38c1.5-8 6.2-12 14-12s12.5 4 14 12"></path>
        <path d="M25 28c5.8.3 9.5 3.6 11 10"></path>
      </svg>
    )
  }

  if (name === 'calendar') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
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
    )
  }

  if (name === 'megaphone') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M14 29h-3a5 5 0 0 1 0-10h3"></path>
        <path d="M14 19l21-8v26l-21-8z"></path>
        <path d="M18 30l3 8h5l-3-7"></path>
        <path d="M38 20a7 7 0 0 1 0 8"></path>
      </svg>
    )
  }

  if (name === 'handshake') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M18 28l5 5a5 5 0 0 0 7 0l9-9"></path>
        <path d="M19 18l-9 9 8 8"></path>
        <path d="M29 17l9 9"></path>
        <path d="M14 23l7-7 6 6"></path>
      </svg>
    )
  }

  if (name === 'heart') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 39S10 31 10 19a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 12-14 20-14 20z"></path>
      </svg>
    )
  }

  if (name === 'clock') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M12 7v6l4 2"></path>
      </svg>
    )
  }

  if (name === 'pin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s7-5.2 7-12a7 7 0 0 0-14 0c0 6.8 7 12 7 12z"></path>
        <circle cx="12" cy="9" r="2.5"></circle>
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2"></rect>
        <path d="m4 7 8 6 8-6"></path>
      </svg>
    )
  }

  if (name === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.2 19.2 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z"></path>
      </svg>
    )
  }

  if (name === 'car') {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M12 28h24l-3-10H15z"></path>
        <path d="M10 28v9"></path>
        <path d="M38 28v9"></path>
        <circle cx="16" cy="37" r="3"></circle>
        <circle cx="32" cy="37" r="3"></circle>
        <path d="M8 28h32"></path>
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9a1 1 0 0 1 1-1z"></path>
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5"></rect>
        <circle cx="12" cy="12" r="4"></circle>
        <circle cx="17" cy="7" r="1"></circle>
      </svg>
    )
  }

  return null
}

export default App
