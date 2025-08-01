const API_Key = '1d742a8a426632fd47d7b84dd38f6c78'
const API_URL = 'https://api.themoviedb.org/3'

export const getPopularMovies = async (page = 1) => {
    const response = await fetch(`${API_URL}/movie/popular?api_key=${API_Key}&language=en-US&page=${page}`);
    const data = await response.json();
    return data.results;
};

export const getMovieDetails = async (movieId) => {
    const response = await fetch(`${API_URL}/movie/${movieId}?api_key=${API_Key}&language=en-US`);
    if (!response.ok) {
        throw new Error('Movie not found');
    }
    const data = await response.json();
    return data;
};
export const searchMovies = async (query, page = 1) => {
    const response = await fetch(`${API_URL}/search/movie?api_key=${API_Key}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`);
    if (!response.ok) {
        throw new Error('Search failed');
    }
    const data = await response.json();
    return data.results;
};