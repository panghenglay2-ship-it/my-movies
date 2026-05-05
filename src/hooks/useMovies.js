import { useEffect, useState } from "react";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

export function useMovies(query = '') {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true)
            setError(null)

            try {
                const endpoint = query ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
                : `${BASE_URL}/movie/popular?api_key=${API_KEY}`

                const res = await fetch(endpoint)
                if (!res.ok) throw new Error("failed to fetch movies")
                
                const data = await res.json()
                setMovies(data.results)
            } catch(err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchMovies()
    }, [query])
    return {movies, loading, error}
}
