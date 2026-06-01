import React, { useState, useEffect } from 'react';
import './App.css';

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  const [d, m, y] = dateStr.split('/').map(Number);
  if (!d || !m || !y) return dateStr;

  const fullYear = y < 100 ? (y > 30 ? 1900 + y : 2000 + y) : y;
  
  try {
    const date = new Date(fullYear, m - 1, d);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

const formatRuntime = (mins) => {
  if (!mins) return 'N/A';
  const num = parseInt(mins, 10);
  if (isNaN(num)) return mins;
  
  const hrs = Math.floor(num / 60);
  const remainingMins = num % 60;
  
  return hrs > 0 
    ? `${num} minutes (${hrs}h ${remainingMins}m)`
    : `${num} minutes`;
};

const getRatingColor = (rating) => {
  const score = parseFloat(rating);
  if (isNaN(score)) return 'rating-medium';
  if (score >= 7.0) return 'rating-high';
  if (score >= 5.0) return 'rating-medium';
  return 'rating-low';
};

export default function App() {
  const [movies, setMovies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [movieDetail, setMovieDetail] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/movies')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch movie list');
        return res.json();
      })
      .then(json => {
        setMovies(json.data || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setMovieDetail(null);
      return;
    }

    setLoadingDetail(true);
    fetch(`/api/movies/${selectedId}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch movie details');
        return res.json();
      })
      .then(json => {
        setMovieDetail(json.data);
        setLoadingDetail(false);
      })
      .catch(err => {
        setError(err.message);
        setLoadingDetail(false);
      });
  }, [selectedId]);

  const filtered = movies.filter(m => {
    const term = search.toLowerCase();
    return (m.title || '').toLowerCase().includes(term) || 
           (m.tagline || '').toLowerCase().includes(term);
  });

  if (selectedId && movieDetail) {
    return (
      <div className="app-container">
        <header className="app-header-custom">
          <div className="logo-section">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
              <line x1="7" y1="2" x2="7" y2="22"></line>
              <line x1="17" y1="2" x2="17" y2="22"></line>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <line x1="2" y1="7" x2="7" y2="7"></line>
              <line x1="2" y1="17" x2="7" y2="17"></line>
              <line x1="17" y1="17" x2="22" y2="17"></line>
              <line x1="17" y1="7" x2="22" y2="7"></line>
            </svg>
            <h1 className="app-title">CineVerse</h1>
          </div>
        </header>

        <main className="main-content">
          <div className="details-wrapper">
            <div className="btn-back-wrapper">
              <button className="btn-back" onClick={() => setSelectedId(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                Back to Movies
              </button>
            </div>

            {loadingDetail ? (
              <div className="details-card loading-state">
                <p>Loading movie files...</p>
              </div>
            ) : (
              <div className="details-card">
                <div className="details-header">
                  <div className="details-title-row">
                    <h2 className="details-title">{movieDetail.title}</h2>
                    <span className={`rating-badge ${getRatingColor(movieDetail.vote_average)}`}>
                      ★ {parseFloat(movieDetail.vote_average || 0).toFixed(1)}
                    </span>
                  </div>
                  {movieDetail.tagline && (
                    <p className="details-tagline">"{movieDetail.tagline}"</p>
                  )}
                </div>

                <div className="details-meta-grid">
                  <div className="meta-item">
                    <span className="meta-label">Release Date</span>
                    <span className="meta-value">{formatDate(movieDetail.release_date)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Runtime</span>
                    <span className="meta-value">{formatRuntime(movieDetail.runtime)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Status</span>
                    <span className="meta-value status-badge">{movieDetail.status}</span>
                  </div>
                </div>

                {movieDetail.overview && (
                  <div className="details-overview-section">
                    <h3 className="section-title">Synopsis</h3>
                    <p className="details-overview-text">{movieDetail.overview}</p>
                  </div>
                )}

                <div className="technical-grid">
                  <div className="tech-item">
                    <span className="tech-label">ID</span>
                    <span className="tech-value">{movieDetail.id}</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-label">Original Title</span>
                    <span className="tech-value">{movieDetail.original_title || movieDetail.title}</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-label">Votes</span>
                    <span className="tech-value">{movieDetail.vote_count?.toLocaleString()}</span>
                  </div>
                  <div className="tech-item">
                    <span className="tech-label">Rating Score</span>
                    <span className="tech-value">{movieDetail.vote_average}/10</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header-custom">
        <div className="logo-section">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
            <line x1="7" y1="2" x2="7" y2="22"></line>
            <line x1="17" y1="2" x2="17" y2="22"></line>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <line x1="2" y1="7" x2="7" y2="7"></line>
            <line x1="2" y1="17" x2="7" y2="17"></line>
            <line x1="17" y1="17" x2="22" y2="17"></line>
            <line x1="17" y1="7" x2="22" y2="7"></line>
          </svg>
          <h1 className="app-title">CineVerse</h1>
        </div>
        <p className="app-subtitle">Explore blockbusters and cinematic classics</p>
      </header>

      <main className="main-content">
        <div className="search-container">
          <div className="search-wrapper">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search movies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="error-banner">
            <p>Error: {error}</p>
          </div>
        )}

        {loading ? (
          <div className="empty-state">
            <p>Loading cinema catalog...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p>No movies match your search.</p>
          </div>
        ) : (
          <div className="movies-grid">
            {filtered.map(movie => (
              <div 
                className="movie-card" 
                key={movie.id}
                onClick={() => setSelectedId(movie.id)}
              >
                <div className="card-top">
                  <h2 className="movie-card-title">{movie.title}</h2>
                  <span className={`rating-badge ${getRatingColor(movie.vote_average)}`}>
                    ★ {parseFloat(movie.vote_average || 0).toFixed(1)}
                  </span>
                </div>
                
                <p className="movie-card-tagline">
                  {movie.tagline ? `"${movie.tagline}"` : 'No tagline available.'}
                </p>
                
                <div className="card-footer">
                  <span>ID: {movie.id}</span>
                  <span className="learn-more-link">
                    Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
