import { useState } from 'react'
import HeroSection from './components/HeroSection'
import MusicSection from './components/MusicSection'
import ShopSection from './components/ShopSection'
import ContactSection from './components/ContactSection'
import './App.css'

function App() {
  const [isEventsFolded, setIsEventsFolded] = useState(false)

  return (
    <div className="App">
      <HeroSection onFoldChange={setIsEventsFolded} />
      <MusicSection isEventsFolded={isEventsFolded} />
      <ShopSection isEventsFolded={isEventsFolded} />
      <ContactSection isEventsFolded={isEventsFolded} />
    </div>
  )
}

export default App
