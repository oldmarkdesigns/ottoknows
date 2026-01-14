import { useState, useEffect, useRef } from 'react'
import './HeroSection.css'
import heroIcon from '../../Assets/HeroIcon.png'
import ottoLogo from '../../Assets/OttoKnowsLogo.png'

const upcomingEvents = [
  {
    eventName: 'EDC THAILAND',
    date: '16',
    month: 'jan',
    year: '2026',
    city: 'Phuket'
  },
  {
    eventName: 'GMO SONIC',
    date: '18',
    month: 'jan',
    year: '2026',
    city: 'Makuhari'
  },
  {
    eventName: "DON'T LET DADDY KNOW",
    date: '14',
    month: 'feb',
    year: '2026',
    city: 'Gdańsk'
  },
  {
    eventName: 'ULTRA',
    date: '14',
    month: 'feb',
    year: '2026',
    city: 'Buenos Aires'
  },
  {
    eventName: 'TOMORROWLAND',
    date: '20',
    month: 'mar',
    year: '2026',
    city: 'Boom'
  },
  {
    eventName: 'COACHELLA',
    date: '12',
    month: 'apr',
    year: '2026',
    city: 'Indio'
  },
  {
    eventName: 'AWAKE FESTIVAL',
    date: '25',
    month: 'apr',
    year: '2026',
    city: 'Amsterdam'
  },
  {
    eventName: 'EDC LAS VEGAS',
    date: '16',
    month: 'may',
    year: '2026',
    city: 'Las Vegas'
  },
  {
    eventName: 'SONIC MANIA',
    date: '22',
    month: 'may',
    year: '2026',
    city: 'Tokyo'
  },
  {
    eventName: 'SUMMERBURST',
    date: '05',
    month: 'jun',
    year: '2026',
    city: 'Stockholm'
  },
  {
    eventName: 'TOMORROWWORLD',
    date: '18',
    month: 'jun',
    year: '2026',
    city: 'Atlanta'
  },
  {
    eventName: 'ELECTRIC DAISY CARNIVAL',
    date: '30',
    month: 'jun',
    year: '2026',
    city: 'Orlando'
  },
  {
    eventName: 'SENSATION',
    date: '15',
    month: 'jul',
    year: '2026',
    city: 'Amsterdam'
  },
  {
    eventName: 'CREAMFIELDS',
    date: '28',
    month: 'aug',
    year: '2026',
    city: 'Liverpool'
  },
  {
    eventName: 'ELECTRIC ZOO',
    date: '02',
    month: 'sep',
    year: '2026',
    city: 'New York'
  }
]

function HeroSection({ onFoldChange }) {
  const [isFolded, setIsFolded] = useState(true)
  const [isFullCover, setIsFullCover] = useState(false)
  const [heroIconPosition, setHeroIconPosition] = useState({ x: 50, y: 50 })
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)
  const [showNavbar, setShowNavbar] = useState(true)
  const lastScrollY = useRef(0)
  const heroRef = useRef(null)
  const mousePositionRef = useRef({ x: null, y: null })
  const animationFrameRef = useRef(null)

  const toggleFold = () => {
    const newFoldedState = !isFolded
    setIsFolded(newFoldedState)
    setIsFullCover(false) // Exit full cover when toggling
    setShowNavbar(true) // Show navbar when folding/unfolding
    if (onFoldChange) {
      onFoldChange(newFoldedState)
    }
  }

  const handleSeeAllClick = (e) => {
    e.preventDefault()
    setIsFolded(false) // Unfold if folded
    setIsFullCover(true) // Enter full cover mode
    setShowNavbar(false) // Hide navbar in full cover
  }

  const handleTourClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.history.pushState(null, '', '#tour')
    
    // Toggle fold state
    const newFoldedState = !isFolded
    setIsFolded(newFoldedState)
    setIsFullCover(false) // Exit full cover if active
    if (onFoldChange) {
      onFoldChange(newFoldedState)
    }
  }

  useEffect(() => {
    // HeroIcon movement - stays in center, avoids mouse when close
    const moveIcon = () => {
      if (!heroRef.current) return

      const rect = heroRef.current.getBoundingClientRect()
      const mouseX = mousePositionRef.current.x
      const mouseY = mousePositionRef.current.y

      setHeroIconPosition((prevPos) => {
        const iconX = (prevPos.x / 100) * rect.width
        const iconY = (prevPos.y / 100) * rect.height

        // Check if mouse is close
        let isMouseClose = false
        if (mouseX !== null && mouseY !== null) {
          const distance = Math.sqrt(
            Math.pow(mouseX - iconX, 2) + Math.pow(mouseY - iconY, 2)
          )
          isMouseClose = distance < 150
        }

        let newX = prevPos.x
        let newY = prevPos.y

        if (isMouseClose) {
          // Avoid mouse - smooth avoidance
          const angle = Math.atan2(iconY - mouseY, iconX - mouseX)
          const moveDistance = 0.3
          newX = prevPos.x + (Math.cos(angle) * moveDistance)
          newY = prevPos.y + (Math.sin(angle) * moveDistance)
          
          // Keep within bounds (10-90%)
          return {
            x: Math.max(10, Math.min(90, newX)),
            y: Math.max(10, Math.min(90, newY))
          }
        } else {
          // Snap back to center smoothly
          const centerX = 50
          const centerY = 50
          const dx = centerX - prevPos.x
          const dy = centerY - prevPos.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 0.1) {
            // Already at center
            return { x: centerX, y: centerY }
          } else {
            // Smoothly move back to center
            const speed = 0.2
            return {
              x: prevPos.x + (dx * speed),
              y: prevPos.y + (dy * speed)
            }
          }
        }
      })

      animationFrameRef.current = requestAnimationFrame(moveIcon)
    }

    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      
      const rect = heroRef.current.getBoundingClientRect()
      mousePositionRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      }
    }

    const handleMouseLeave = () => {
      mousePositionRef.current = { x: null, y: null }
    }

      const heroElement = heroRef.current
      if (heroElement) {
        heroElement.addEventListener('mousemove', handleMouseMove)
        heroElement.addEventListener('mouseleave', handleMouseLeave)
        animationFrameRef.current = requestAnimationFrame(moveIcon)
      
      return () => {
        heroElement.removeEventListener('mousemove', handleMouseMove)
        heroElement.removeEventListener('mouseleave', handleMouseLeave)
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
      }
    }
  }, [])

  useEffect(() => {
    // Notify parent of initial folded state
    if (onFoldChange) {
      onFoldChange(true)
    }
  }, [])

  useEffect(() => {
    let ticking = false
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
          
          // Hide scroll indicator immediately when scrolling
          setShowScrollIndicator(scrollY === 0)
          
          // Navbar visibility based on scroll direction
          if (scrollY > 100) {
            if (scrollY > lastScrollY.current) {
              setShowNavbar(false)
            } else {
              setShowNavbar(true)
            }
          } else {
            setShowNavbar(true)
          }
          
          lastScrollY.current = scrollY
          ticking = false
        })
        ticking = true
      }
    }

    // Check initial scroll position
    const initialScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop
    setShowScrollIndicator(initialScrollY === 0)
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogoClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.history.pushState(null, '', '#home')
    
    // Scroll to top - try multiple methods to ensure it works
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    })
    
    // Also try scrolling the document elements directly
    if (document.documentElement) {
      document.documentElement.scrollTo({ top: 0, behavior: 'smooth' })
    }
    if (document.body) {
      document.body.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleMusicClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.history.pushState(null, '', '#music')
    
    const musicSection = document.getElementById('music-section')
    if (musicSection) {
      musicSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const handleShopClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.history.pushState(null, '', '#shop')
    
    const shopSection = document.getElementById('shop-section')
    if (shopSection) {
      shopSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  const handleContactClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.history.pushState(null, '', '#contact')
    
    const contactSection = document.getElementById('contact-section')
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <div className="hero-section">
      {/* Left Sidebar - Upcoming Events */}
      <div className={`events-sidebar ${isFolded ? 'folded' : ''} ${isFullCover ? 'full-cover' : ''}`}>
        <button className="chevron-toggle" onClick={toggleFold} aria-label="Toggle events menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d={isFolded ? "M7 4L13 10L7 16" : "M13 4L7 10L13 16"} 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="events-content">
          <h2 className="events-title">
            <span>Upcoming</span>
            <span>events</span>
          </h2>
          <div className="events-list">
            {(isFullCover ? upcomingEvents : upcomingEvents.slice(0, 5)).map((event, index) => (
              <div key={index} className="event-item">
                <span className="event-name">{event.eventName}</span>
                <span className="event-date-location">{event.month.toUpperCase()} {event.date}, {event.year} • {event.city.toUpperCase()}</span>
              </div>
            ))}
          </div>
          {!isFullCover && (
            <a href="#tour" className="see-all-link" onClick={handleSeeAllClick}>See all</a>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="hero-main">
        <div 
          ref={heroRef}
          className="hero-background"
        >
          <img 
            src={heroIcon}
            alt="Hero Icon"
            className={`hero-icon ${isFolded ? 'expanded' : ''}`}
            style={{
              left: `${heroIconPosition.x}%`,
              top: `${heroIconPosition.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          />
          <nav className={`main-navigation ${showNavbar && !isFullCover ? 'visible' : 'hidden'} ${isFolded ? 'events-folded' : ''}`}>
            <a href="#home" className="nav-logo" onClick={handleLogoClick}>
              <img src={ottoLogo} alt="OTTO KNOWS" className="artist-logo" />
            </a>
            <a href="#music" className="nav-item" onClick={handleMusicClick}>
              <span className="nav-label">Music</span>
              <span className="nav-subtitle">New release: Mom & Dad</span>
            </a>
            <a href="#tour" className="nav-item" onClick={handleTourClick}>
              <span className="nav-label">Tour</span>
              <span className="nav-subtitle">Upcoming events</span>
            </a>
            <a href="#shop" className="nav-item" onClick={handleShopClick}>
              <span className="nav-label">Shop</span>
            </a>
            <a href="#contact" className="nav-item" onClick={handleContactClick}>
              <span className="nav-label">Contact</span>
            </a>
          </nav>
          {showScrollIndicator && (
            <div className="scroll-indicator">
              <span className="scroll-text">Scroll down to read more</span>
              <div className="scroll-chevron">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HeroSection
