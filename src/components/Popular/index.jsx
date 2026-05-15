import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import {ClipLoader} from 'react-spinners'
import Header from '../Header'
import Footer from '../Footer'
import MovieItem from '../MovieItem'
import endpoints from '../endpoints'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const Popular = () => {
  const [popularMoviesData, setPopularMoviesData] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    getPopularMovies()
  }, [])

  const getPopularMovies = async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(endpoints.popularMoviesApi, options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.results.map(eachMovie => ({
        id: eachMovie.id,
        title: eachMovie.title,
        posterPath: eachMovie.poster_path,
      }))

      const filteredMovies = updatedData.filter(
        eachMovie => eachMovie.posterPath !== null,
      )

      setPopularMoviesData(filteredMovies)

      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const changeSearchInput = value => {
    setSearchInput(value)
  }

  const getMoviesWithInitialValue = () => {}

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

      <p className="failure-text">Something went wrong. Please try again</p>

      <button type="button" className="retry-button" onClick={getPopularMovies}>
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <ul className="popular-movies-list">
      {popularMoviesData.map(eachMovie => (
        <MovieItem key={eachMovie.id} movieDetails={eachMovie} />
      ))}
    </ul>
  )

  const renderPopularMovies = () => {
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
    <div className="popular-container">
      <Header
        searchInput={searchInput}
        changeSearchInput={changeSearchInput}
        getMoviesWithInitialValue={getMoviesWithInitialValue}
      />

      {renderPopularMovies()}

      <Footer />
    </div>
  )
}

export default Popular
