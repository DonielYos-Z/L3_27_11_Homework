import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function VOD() {
    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(false)
    useEffect(() => {
        doApi()
    }, [])
    const doApi = async () => {
        const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US"
        try {
            setLoading(true)
            const { data } = await axios.get(url)
            setMovies(data.items)
            setLoading(false)
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div className="container">
            <h2>VOD Movies</h2>
            {loading && <h3>Loading...</h3>}
            <div className="row">
                {movies.map((movie, i) => (
                    <div key={movie.id} className="col-md-4 mb-4">
                        <div className="card">
                            <img
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                alt={movie.title}
                                className="card-img-top"
                            />
                            <div className="card-body">
                                <h5 className="card-title">{movie.title}</h5>
                                <p>Release: {movie.release_date}</p>
                                <Link to={`/movieinfo/${movie.id}`} className="btn btn-dark">
                                    MORE INFO
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
