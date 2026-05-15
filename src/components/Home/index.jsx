import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import BeatLoader from 'react-spinners/BeatLoader'
import Header from '../Header'
import Footer from '../Footer'
import ReactSlick from '../ReactSlick'
import endpoints from '../endpoints'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [originalMovies, setOriginalMovies] = useState([])

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  useEffect(() => {
    getHomeMoviesData()
  }, [])

  const getHomeMoviesData = async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const trendingResponse = await fetch(endpoints.trendingMoviesApi, options)

    const originalsResponse = await fetch(endpoints.originalsApi, options)

    if (trendingResponse.ok && originalsResponse.ok) {
      const trendingData = await trendingResponse.json()

      const originalsData = await originalsResponse.json()

      const updatedTrendingData = trendingData.results.map(eachMovie => ({
        id: eachMovie.id,
        title: eachMovie.title,
        posterPath: eachMovie.poster_path,
      }))

      const updatedOriginalsData = originalsData.results.map(eachMovie => ({
        id: eachMovie.id,
        title: eachMovie.title,
        overview: eachMovie.overview,
        backdropPath: eachMovie.backdrop_path,
        posterPath: eachMovie.poster_path,
      }))

      setTrendingMovies(updatedTrendingData)

      setOriginalMovies(updatedOriginalsData)

      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <BeatLoader color="#ffffff" size={15} />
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

      <button type="button" onClick={getHomeMoviesData}>
        Try Again
      </button>
    </div>
  )

  const renderSuccessView = () => {
    const randomMovie =
      originalMovies[Math.floor(Math.random() * originalMovies.length)]

    return (
      <>
        <div
          className="banner-section"
          style={{
            backgroundImage: `url(${randomMovie.backdropPath})`,
          }}
        >
          <div className="banner-content">
            <h1>{randomMovie.title}</h1>

            <p>{randomMovie.overview}</p>

            <button type="button">Play</button>
          </div>
        </div>

        <div className="movies-container">
          <h1>Trending Now</h1>

          <ReactSlick
            apiStatus={apiStatus}
            moviesList={trendingMovies}
            retryFn={getHomeMoviesData}
          />

          <h1>Originals</h1>

          <ReactSlick
            apiStatus={apiStatus}
            moviesList={originalMovies}
            retryFn={getHomeMoviesData}
          />
        </div>

         <Footer /> 
      </>
    )
  }

  const renderHomeMovies = () => {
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
    <div className="home-container">
      <Header /> 

     {renderHomeMovies()}
    </div>
  )
}
export default Home
