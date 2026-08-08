<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SoundPulse | Web Player</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="trial.css">
</head>
<body>

  <canvas id="particle-canvas"></canvas>

  <div class="spotify-app">
    <aside class="sidebar">
      <div class="brand">
        <i class="fa-brands fa-spotify"></i>
        <span>SOUND<span>PULSE</span></span>
      </div>

      <nav class="nav-group">
        <a href="#home" class="nav-item active"><i class="fa-solid fa-house"></i> Home</a>
        <a href="#browse" class="nav-item"><i class="fa-solid fa-compass"></i> Browse</a>
        <a href="#charts" class="nav-item"><i class="fa-solid fa-chart-line"></i> Top Charts</a>
        <a href="#genres" class="nav-item"><i class="fa-solid fa-sliders"></i> Genres & Moods</a>
      </nav>

      <div class="library-widget">
        <div class="lib-header">
          <i class="fa-solid fa-bookmark"></i>
          <span>Your Library</span>
        </div>
        <ul class="playlist-list">
          <li><i class="fa-solid fa-music"></i> Chill Lofi Beats</li>
          <li><i class="fa-solid fa-bolt"></i> Workout Energy</li>
          <li><i class="fa-solid fa-fire"></i> Top Hits 2026</li>
        </ul>
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div class="nav-arrows">
          <button class="arrow-btn"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="arrow-btn"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
        <div class="user-profile">
          <span class="badge">FREE ACCOUNT</span>
          <span class="username">Listener</span>
        </div>
      </header>

      <section class="hero-banner" id="home">
        <div class="hero-art">
          <div class="album-cover-wrapper">
            <div class="album-placeholder-hero">🎧</div>
            <button class="play-hero-btn" id="heroPlayBtn"><i class="fa-solid fa-play"></i></button>
          </div>
        </div>

        <div class="hero-details">
          <span class="verified-tag"><i class="fa-solid fa-circle-check"></i> Featured Playlist</span>
          <h1 class="artist-name">GLOBAL TOP 50</h1>
          <p class="stats">Updated daily • 5,420,100 followers</p>
          <p class="bio-text">
            Your daily update of the most played tracks right now across the globe. Jump into the hottest tracks trending this week.
          </p>

          <div class="hero-actions">
            <button class="spotify-btn primary" id="playAllBtn"><i class="fa-solid fa-play"></i> Play All</button>
            <button class="spotify-btn secondary"><i class="fa-regular fa-heart"></i> Save to Library</button>
          </div>
        </div>
      </section>

      <section class="section-space" id="charts">
        <div class="section-header">
          <h2>Trending Tracks</h2>
          <span>Most streamed songs this week</span>
        </div>

        <div class="tracklist">
          <div class="track-row">
            <span class="track-num">1</span>
            <div class="track-title-block">
              <div class="track-icon">🎵</div>
              <div>
                <p class="track-name">Midnight Resonance</p>
                <p class="track-artist">Aether</p>
              </div>
            </div>
            <span class="track-album">Neon Dreams</span>
            <span class="track-duration">3:45</span>
          </div>

          <div class="track-row">
            <span class="track-num">2</span>
            <div class="track-title-block">
              <div class="track-icon">🎶</div>
              <div>
                <p class="track-name">Electric Horizon</p>
                <p class="track-artist">Pulse Wave</p>
              </div>
            </div>
            <span class="track-album">Cybernetics</span>
            <span class="track-duration">4:12</span>
          </div>

          <div class="track-row">
            <span class="track-num">3</span>
            <div class="track-title-block">
              <div class="track-icon">🎧</div>
              <div>
                <p class="track-name">Acoustic Drift</p>
                <p class="track-artist">Solaris</p>
              </div>
            </div>
            <span class="track-album">Unplugged Sessions</span>
            <span class="track-duration">2:58</span>
          </div>
        </div>
      </section>

      <section class="section-space" id="genres">
        <div class="section-header">
          <h2>Popular Genres</h2>
          <span>Stream distribution by popularity</span>
        </div>

        <div class="eq-grid">
          <div class="eq-card">
            <div class="eq-header">
              <span class="eq-label">Synthwave & Electronic</span>
              <span class="eq-val">92% Popularity</span>
            </div>
            <div class="eq-track"><div class="eq-fill" data-width="92%"></div></div>
          </div>

          <div class="eq-card">
            <div class="eq-header">
              <span class="eq-label">Hip Hop & Trap</span>
              <span class="eq-val">88% Popularity</span>
            </div>
            <div class="eq-track"><div class="eq-fill" data-width="88%"></div></div>
          </div>

          <div class="eq-card">
            <div class="eq-header">
              <span class="eq-label">Pop & Indie</span>
              <span class="eq-val">81% Popularity</span>
            </div>
            <div class="eq-track"><div class="eq-fill" data-width="81%"></div></div>
          </div>

          <div class="eq-card">
            <div class="eq-header">
              <span class="eq-label">Lo-Fi & Ambient</span>
              <span class="eq-val">75% Popularity</span>
            </div>
            <div class="eq-track"><div class="eq-fill" data-width="75%"></div></div>
          </div>
        </div>
      </section>

      <section class="section-space" id="browse">
        <div class="section-header">
          <h2>New Album Releases</h2>
          <span>Fresh music added this week</span>
        </div>

        <div class="album-grid">
          <article class="album-card">
            <div class="album-img-wrapper">
              <div class="album-placeholder-icon">💿</div>
              <button class="play-hover-btn"><i class="fa-solid fa-play"></i></button>
            </div>
            <h3>Quantum Echoes</h3>
            <p>2026 • 12 Songs</p>
          </article>

          <article class="album-card">
            <div class="album-img-wrapper">
              <div class="album-placeholder-icon">🎸</div>
              <button class="play-hover-btn"><i class="fa-solid fa-play"></i></button>
            </div>
            <h3>Velvet Sunset</h3>
            <p>2026 • 10 Songs</p>
          </article>

          <article class="album-card">
            <div class="album-img-wrapper">
              <div class="album-placeholder-icon">🎹</div>
              <button class="play-hover-btn"><i class="fa-solid fa-play"></i></button>
            </div>
            <h3>Atmosphere Vol. 1</h3>
            <p>2026 • 8 Songs</p>
          </article>
        </div>
      </section>

      <footer class="spotify-footer">
        <p>© 2026 SoundPulse Web Player Platform</p>
      </footer>
    </main>
  </div>

  <div class="now-playing-bar">
    <div class="np-track-info">
      <div class="np-thumb-placeholder">🎵</div>
      <div>
        <p class="np-title">Midnight Resonance</p>
        <p class="np-artist">Aether</p>
      </div>
      <button class="like-btn"><i class="fa-regular fa-heart"></i></button>
    </div>

    <div class="np-controls">
      <div class="control-buttons">
        <button><i class="fa-solid fa-shuffle"></i></button>
        <button><i class="fa-solid fa-backward-step"></i></button>
        <button class="play-main-btn" id="globalPlayBtn"><i class="fa-solid fa-play"></i></button>
        <button><i class="fa-solid fa-forward-step"></i></button>
        <button><i class="fa-solid fa-repeat"></i></button>
      </div>
      <div class="progress-container">
        <span class="time-curr">1:24</span>
        <div class="progress-bar"><div class="progress-fill"></div></div>
        <span class="time-total">3:45</span>
      </div>
    </div>

    <div class="np-volume">
      <i class="fa-solid fa-volume-high"></i>
      <div class="volume-bar"><div class="volume-fill"></div></div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
