const API_KEY = '654432a6c00e7be184113c9ae8e38f88';
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p/w500';
export const IMG_ORIGINAL = 'https://image.tmdb.org/t/p/original';

const get = async (endpoint, params = {}) => {
  const query = new URLSearchParams({ api_key: API_KEY, language: 'en-US', ...params }).toString();
  const res = await fetch(`${BASE_URL}${endpoint}?${query}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

export const fetchTrending = () => get('/trending/movie/week');
export const fetchPopular = () => get('/movie/popular');
export const fetchTopRated = () => get('/movie/top_rated');
export const fetchNowPlaying = () => get('/movie/now_playing');
export const fetchUpcoming = () => get('/movie/upcoming');
export const fetchMovieDetails = (id) => get(`/movie/${id}`, { append_to_response: 'credits,videos' });
export const searchMovies = (query, page = 1) => get('/search/movie', { query, page });
export const fetchByGenre = (genreId, page = 1) => get('/discover/movie', { with_genres: genreId, sort_by: 'popularity.desc', page });
export const fetchGenres = () => get('/genre/movie/list');

export const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 10749, name: 'Romance' },
  { id: 16, name: 'Animation' },
  { id: 53, name: 'Thriller' },
];
