import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {ClipLoader} from 'react-spinners'
import Header from '../Header'
import Footer from '../Footer'
import SimilarMovieDetails from '../SimilarMovieDetails'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const MovieItemDetails = () => {
  const {id} = useParams()

  const [movieDetails, setMovieDetails] = useState({
    genres: [],
    spokenLanguages: [],
  })

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    getMovieDetails()
  }, [id])

  const getMovieDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/movies-app/movies/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const fetchedData = await response.json()

      const movieData = fetchedData.movie_details

      const updatedData = {
        title: movieData.title,
        overview: movieData.overview,
        posterPath: movieData.poster_path,
        backdropPath: movieData.backdrop_path,
        runtime: movieData.runtime,
        adult: movieData.adult,
        releaseDate: movieData.release_date,
        voteCount: movieData.vote_count,
        voteAverage: movieData.vote_average,
        budget: movieData.budget,
        genres: movieData.genres,
        spokenLanguages: movieData.spoken_languages,
      }

      setMovieDetails(updatedData)

      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <ClipLoader color="#ffffff" size={50} />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />

      <p>Something went wrong. Please try again</p>

      <button
        type="button"
        className="failure-view-container button "
        onClick={getMovieDetails}
      >
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => {
    const {
      title,
      overview,
      posterPath,
      runtime,
      adult,
      releaseDate,
      voteCount,
      voteAverage,
      budget,
      genres,
      spokenLanguages,
    } = movieDetails

    const hours = Math.floor(runtime / 60)
    const minutes = runtime % 60

    return (
      <>
        <div className="movie-details-content">
          <img src={posterPath} alt={title} className="movie-details-image" />

          <h1 className="movie-name">{title}</h1>

          <p>
            {hours}h {minutes}m
          </p>

          <p>{adult ? 'A' : 'U/A'}</p>

          <p>{releaseDate.slice(0, 4)}</p>

          <p>{overview}</p>

          <button type="button" className="play-button">
            Play
          </button>

          <div className="movie-extra-details">
            <div>
              <h1>genres</h1>

              <ul>
                {genres.map(eachGenre => (
                  <li key={eachGenre.id}>
                    <p>{eachGenre.name}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h1>Audio Available</h1>

              <ul>
                {spokenLanguages.map(eachLanguage => (
                  <li key={eachLanguage.english_name}>
                    <p>{eachLanguage.english_name}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h1>Rating Count</h1>

              <p>{voteCount}</p>
            </div>

            <div>
              <h1>Rating Average</h1>

              <p>{voteAverage}</p>
            </div>

            <div>
              <h1>Budget</h1>

              <p>{budget}</p>
            </div>

            <div>
              <h1>Release Date</h1>

              <p>{releaseDate}</p>
            </div>
          </div>
        </div>

        <SimilarMovieDetails />

        <Footer />
      </>
    )
  }

  const renderMovieDetails = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderSuccessView()

      case apiStatusConstants.failure:
        return renderFailureView()

      case apiStatusConstants.inProgress:
        return renderLoadingView()

      default:
        return null
    }
  }

  return (
    <div className="movie-item-details-container">
      <Header />

      {renderMovieDetails()}
    </div>
  )
}

export default MovieItemDetails
