import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'

import endpoints from '../endpoints'

import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showError, setShowError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = jwtTokenValue => {
    Cookies.set('jwt_token', jwtTokenValue, {
      expires: 30,
    })

    navigate('/')
  }

  const onSubmitFailure = error => {
    setShowError(true)
    setErrorMsg(error)
  }

  const onSubmitForm = async event => {
    event.preventDefault()

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(endpoints.loginApi, options)

    const data = await response.json()

    if (response.ok) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  }
  const onChangeUsername = event => {
    setUsername(event.target.value)
  }
  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={onSubmitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="login website logo"
          className="login-logo"
        />

        <label htmlFor="username">USERNAME</label>

        <input
          id="username"
          type="text"
          value={username}
          onChange={onChangeUsername}
        />

        <label htmlFor="password">PASSWORD</label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={onChangePassword}
        />

        <button type="submit" className="login-form button">
          Login
        </button>

        {showError && <p className="error-message">{errorMsg}</p>}
      </form>
    </div>
  )
}

export default Login
