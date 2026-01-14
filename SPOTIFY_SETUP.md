# Spotify API Setup

To fetch real data from Spotify, you'll need to set up a backend proxy endpoint.

## Option 1: Backend Proxy (Recommended)

Create a backend endpoint at `/api/spotify/artist/{artistId}` that:
1. Handles Spotify API authentication securely (keeps client secret on server)
2. Fetches artist albums/tracks
3. Returns formatted data

The MusicSection component will automatically use this endpoint if available.

## Option 2: Direct API (Development Only)

For development, you can temporarily use Spotify's API directly by:
1. Getting a Spotify Client ID and Secret from https://developer.spotify.com/dashboard
2. Update `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` in `MusicSection.jsx`
3. Note: This exposes your secret - only use for development!

## Otto Knows Spotify Artist ID
`2tBQ9wYq1lYxJNGBzJXJ8K`

The component will fall back to mock data if the API is unavailable.
