import {Link, useNavigate} from 'react-router-dom'
import {HiOutlineSearch} from 'react-icons/hi'

import './index.css'

const Header = props => {
  const navigate = useNavigate()

  const {
    searchInput = '',
    changeSearchInput = () => {},
    getMoviesWithInitialValue = () => {},
  } = props

  const onChangeSearch = event => {
    changeSearchInput(event.target.value)
  }

  const onClickSearch = () => {
    getMoviesWithInitialValue()
    navigate('/search')
  }

  return (
    <header className="header-container">
      <div className="nav-content">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/popular" className="nav-link">
              Popular
            </Link>
          </li>
        </ul>
      </div>

      <div className="right-content">
        <div className="search-container">
          <input
            type="search"
            value={searchInput}
            className="search-input"
            placeholder="Search"
            onChange={onChangeSearch}
          />

          <button
            type="button"
            className="search-button"
            data-testid="searchButton"
            onClick={onClickSearch}
          >
            <HiOutlineSearch className="search-icon" />
          </button>
        </div>

        <Link to="/account">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
            className="profile-image"
          />
        </Link>
      </div>
    </header>
  )
}

export default Header
