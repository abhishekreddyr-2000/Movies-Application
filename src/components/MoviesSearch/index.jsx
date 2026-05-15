import {useState} from 'react'
import Cookies from 'js-cookie'
import Header from '../Header'
import MovieItem from '../MovieItem'
import './index.css'

const MoviesSearch = () => {
  const [searchInput, setSearchInput] = useState('')
  const [moviesList, setMoviesList] = useState([])

  const getSearchResults = async () => {
    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    const updatedData = data.results.map(each => ({
      id: each.id,
      title: each.title,
      posterPath: each.poster_path,
    }))

    setMoviesList(updatedData)
  }
  const onChangesetSearchInput = event => {
    setSearchInput(event.target.value)
  }
  return (
    <div className="search-container">
      <Header />

      <div className="search-input-container">
        <input
          type="search"
          className="search-input"
          placeholder="Search"
          value={searchInput}
          onChange={onChangesetSearchInput}
        />

        <button type="button" className="search-btn" onClick={getSearchResults}>
          Search
        </button>
      </div>

      <ul className="popular-movies-list">
        {moviesList.map(each => (
          <MovieItem key={each.id} movieDetails={each} />
        ))}
      </ul>
    </div>
  )
}

export default MoviesSearch
