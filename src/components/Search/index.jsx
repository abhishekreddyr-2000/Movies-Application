import {useState} from 'react'
import Cookies from 'js-cookie'
import {BeatLoader} from 'react-spinners'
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

const Search = () => {
  const [searchInput, setSearchInput] = useState('')
  const [moviesList, setMoviesList] = useState([])

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

  const getSearchMovies = async () => {
    setApiStatus(apiStatusConstants.inProgress)

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const apiUrl = `${endpoints.searchMoviesApi}?search=${searchInput}`

    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const data = await response.json()

      const updatedData = data.results.map(eachMovie => ({
        id: eachMovie.id,
        title: eachMovie.title,
        posterPath: eachMovie.poster_path,
      }))

      setMoviesList(updatedData)

      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  const renderLoadingView = () => (
    <div data-testid="loader" className="loader-container">
      <BeatLoader color="#ffffff" size={15} />
    </div>
  )

  const renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />

      <p>Something went wrong. Please try again</p>

      <button type="button" onClick={getSearchMovies}>
        Try Again
      </button>
    </div>
  )

  const renderNoMoviesView = () => (
    <div className="no-movies-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no movies"
        className="no-movies-image"
      />

      <p className="no-movies-text">
        Your search for {searchInput} did not find any matches.
      </p>
    </div>
  )

  const renderSuccessView = () => {
    if (moviesList.length === 0) {
      return renderNoMoviesView()
    }

    return (
      <ul className="search-movies-list">
        {moviesList.map(eachMovie => (
          <MovieItem key={eachMovie.id} movieDetails={eachMovie} />
        ))}
      </ul>
    )
  }

  const renderSearchMovies = () => {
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
    <div className="search-page-container">
      <Header
        searchInput={searchInput}
        changeSearchInput={setSearchInput}
        getMoviesWithInitialValue={getSearchMovies}
      />

      {renderSearchMovies()}

      <Footer />
    </div>
  )
}

export default Search
