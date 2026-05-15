import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import './index.css'

const MovieDetails = () => {
  const {id} = useParams()

  const [movie, setMovie] = useState({})

  useEffect(() => {
    getMovieDetails()
  }, [])

  const getMovieDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(
      `https://apis.ccbp.in/movies-app/movies/${id}`,
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      },
    )

    const data = await response.json()

    setMovie(data.movie_details)
  }

  return (
    <div className="movie-details-container">
      <h1 className="movie-details-title">{movie.title}</h1>

      <img
        src={movie.poster_path}
        alt={movie.title}
        className="movie-details-image"
      />

      <p className="movie-details-overview">{movie.overview}</p>
    </div>
  )
}

export default MovieDetails
