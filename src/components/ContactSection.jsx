import { useState } from 'react'
import './ContactSection.css'
import ibizaEdited from '../../Assets/IbizaEdited.png'

function ContactSection({ isEventsFolded }) {
  const [copied, setCopied] = useState(false)
  const email = 'contact@ottoknows.com'

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy email:', err)
    }
  }

  return (
    <section id="contact-section" className={`contact-section ${isEventsFolded ? 'events-folded' : ''}`}>
      <div className="contact-container">
        <div className="contact-email-wrapper">
          <span className="contact-label">Email me at</span>
          <div className="contact-email-container">
            <a href={`mailto:${email}`} className="contact-email">
              {email}
            </a>
            <button
              className="contact-copy-button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="6" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M4 4H12V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M2 2H10V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
              </svg>
            </button>
          </div>
          {copied && <span className="contact-copied">Copied!</span>}
        </div>
      </div>
      <div className="contact-ibiza-image-wrapper">
        <img src={ibizaEdited} alt="Ibiza" className="contact-ibiza-image" />
      </div>
    </section>
  )
}

export default ContactSection
