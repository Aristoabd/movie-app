import { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // 👇 MASUKKAN API KEY ANDA DI SINI 👇
  const API_URL = 'https://www.omdbapi.com/?apikey=e4a651fa'; 

  const searchMovies = async (title) => {
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();
      if (data.Search) {
        setMovies(data.Search);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    searchMovies('Avengers'); 
  }, []);

  return (
    <div className="app">
      {/* NAVBAR ALA NETFLIX */}
      <nav className="navbar">
        <div className="logo">Rekomendasi <span style={{fontSize:'12px', color:'white'}}>BY ARISTO</span></div>
        <div className="search-bar">
          <input
            placeholder="Titles, people, genres"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
          />
          <button onClick={() => searchMovies(searchTerm)}>
            🔍
          </button>
        </div>
      </nav>

      {/* HERO SECTION (JUDUL UTAMA) */}
      <div className="hero">
        <h2>Film, TV shows, and more</h2>
        <p>Watch anywhere. Cancel anytime.</p>
      </div>

      {/* DAFTAR FILM */}
      <div className="movie-container">
        <h3 className="section-title">Inspired by Netflix</h3>
        <div className="movie-grid">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <div className="poster-wrapper">
                  <img 
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400'} 
                    alt={movie.Title} 
                  />
                  <div className="overlay">
                    <h4>{movie.Title}</h4>
                    <p>{movie.Year}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty">
              <h2>No movies found</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;