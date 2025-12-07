import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

export default function MovieInfo() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState(null)
    useEffect(() => {
        doApi()
    }, [])
    const doApi = async () => {
        const url = "https://api.themoviedb.org/3/list/20?api_key=d4bc3c640586e7f90dc68d8b300247ff&language=en-US"
        try {
            const { data } = await axios.get(url)
            const found = data.items.find(item => item.id == id)
            setMovie(found)
        } catch (err) {
            console.log(err)
        }
    }
    if (!movie) return <h3>Loading...</h3>
    return (
        <div className="container">
            <h2>{movie.title}</h2>
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="img-fluid mb-3"
            />
            <p>{movie.overview}</p>
            <button onClick={() => navigate(-1)} className="btn btn-secondary">Back</button>
        </div>
    )
}
