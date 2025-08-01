import MovieCard from '../components/MovieCard';
import React, { useState, useEffect, use } from 'react';
import{searchMovies,getMovieDetails, getPopularMovies} from '../services/Api';
import '../css/Home.css'; // Assuming you have a CSS file for styling


function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const loadMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.error("Failed to fetch popular movies:", error);  
                setError("Failed to fetch popular movies. Please try again later.");
            }
            finally{ setLoading(false); }
        }
        loadMovies();
    },[]);

    const searchOnClick = (e) => {
        e.preventDefault();
        alert("Search functionality result is " + searchQuery);
    };

    return ( 
        <div className="home">
            <h1>Welcome to the Movie App</h1>
            <p>Explore your favorite movies and discover new ones!</p>
            <div className="movie-list">
                <form onSubmit={searchOnClick} className='search-form'>
                    <input type="text" 
                    placeholder="Search for a movie..."
                    className='searchText'
                    value={searchQuery}
                    onChange={(e)=>setSearchQuery(e.target.value)} />
                    <button type="submit" className='search-button'>Search</button>
                </form>
                <div className='movies-grid'>
                                    {movies.map((movie, index) => (movie.title.toLocaleLowerCase().startsWith(searchQuery)&&
                    <MovieCard key={index} movie={movie} />
                ))}
                </div>

            </div>
        </div>
     );
}

export default Home;