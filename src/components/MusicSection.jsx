import { useState, useEffect } from 'react'
import './MusicSection.css'

// Spotify API - Use a backend proxy endpoint for production
// Example: '/api/spotify/artist/2tBQ9wYq1lYxJNGBzJXJ8K'
const SPOTIFY_PROXY_URL = '/api/spotify/artist/2tBQ9wYq1lYxJNGBzJXJ8K'
const ARTIST_ID = '2tBQ9wYq1lYxJNGBzJXJ8K' // Otto Knows Spotify Artist ID

function MusicSection({ isEventsFolded }) {
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSpotifyTracks()
  }, [])

  const fetchSpotifyTracks = async () => {
    try {
      // Try to fetch from backend proxy first
      const response = await fetch(SPOTIFY_PROXY_URL)
      
      if (response.ok) {
        const data = await response.json()
        if (data.albums && data.albums.length > 0) {
          // Get more detailed info for each album
          const tracksWithDetails = await Promise.all(
            data.albums.slice(0, 5).map(async (album) => {
              // Fetch album tracks to get the main track
              const tracksResponse = await fetch(`${SPOTIFY_PROXY_URL}/album/${album.id}`)
              let mainTrack = null
              if (tracksResponse.ok) {
                const tracksData = await tracksResponse.json()
                mainTrack = tracksData.tracks?.[0]
              }
              
              return {
                id: album.id,
                name: album.name,
                image: album.images?.[0]?.url || album.images?.[1]?.url || '',
                spotifyUrl: album.external_urls?.spotify || mainTrack?.external_urls?.spotify || `https://open.spotify.com/artist/${ARTIST_ID}`,
                releaseDate: album.release_date || '2024',
                trackName: mainTrack?.name || album.name,
                artist: album.artists?.[0]?.name || 'Otto Knows',
                albumType: album.album_type || 'single',
                totalTracks: album.total_tracks || 1
              }
            })
          )
          setTracks(tracksWithDetails)
          setLoading(false)
          return
        }
      }
    } catch (error) {
      console.log('Backend proxy not available, using enhanced mock data:', error)
    }
    
    // Fallback to enhanced mock data
    setTracks(getMockTracks())
    setLoading(false)
  }

  const getMockTracks = () => {
    // Enhanced mock data with placeholder images that will show nice gradients
    return [
      {
        id: '1',
        name: 'Mom & Dad',
        image: '', // Empty string will trigger placeholder
        spotifyUrl: 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K?si=example1',
        releaseDate: '2024-01-15',
        trackName: 'Mom & Dad',
        artist: 'Otto Knows',
        albumType: 'single',
        totalTracks: 1
      },
      {
        id: '2',
        name: 'ORIGO',
        image: '',
        spotifyUrl: 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K?si=example2',
        releaseDate: '2023-06-20',
        trackName: 'ORIGO',
        artist: 'Otto Knows',
        albumType: 'single',
        totalTracks: 1
      },
      {
        id: '3',
        name: 'Parachute',
        image: '',
        spotifyUrl: 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K?si=example3',
        releaseDate: '2023-03-10',
        trackName: 'Parachute',
        artist: 'Otto Knows',
        albumType: 'single',
        totalTracks: 1
      },
      {
        id: '4',
        name: 'Dying For You',
        image: '',
        spotifyUrl: 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K?si=example4',
        releaseDate: '2022-09-05',
        trackName: 'Dying For You',
        artist: 'Otto Knows',
        albumType: 'single',
        totalTracks: 1
      },
      {
        id: '5',
        name: 'Next To Me',
        image: '',
        spotifyUrl: 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K?si=example5',
        releaseDate: '2022-05-18',
        trackName: 'Next To Me',
        artist: 'Otto Knows',
        albumType: 'single',
        totalTracks: 1
      }
    ]
  }

  return (
    <section id="music-section" className={`music-section ${isEventsFolded ? 'events-folded' : ''}`}>
      <div className="music-container">
        <div className="music-title-wrapper">
          <h2 className="music-title">Music</h2>
          <span className="music-subtitle">New release: Mom & Dad</span>
        </div>
        {loading ? (
          <div className="music-loading">Loading...</div>
        ) : (
          <div className="music-grid">
            {tracks.map((track) => (
              <a
                key={track.id}
                href={track.spotifyUrl || 'https://open.spotify.com/artist/2tBQ9wYq1lYxJNGBzJXJ8K'}
                target="_blank"
                rel="noopener noreferrer"
                className="music-card"
                style={{ pointerEvents: 'auto' }}
              >
                <div className={`music-card-image ${!track.image ? 'placeholder' : ''}`}>
                  {track.image ? (
                    <img 
                      src={track.image} 
                      alt={track.name}
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.parentElement.classList.add('placeholder')
                      }}
                    />
                  ) : null}
                </div>
                <div className="music-card-info">
                  <h3 className="music-card-title">{track.name}</h3>
                  <p className="music-card-artist">{track.artist}</p>
                  <p className="music-card-date">{new Date(track.releaseDate).getFullYear()}</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default MusicSection
