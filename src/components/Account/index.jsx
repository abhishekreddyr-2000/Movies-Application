import Cookies from 'js-cookie'
import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const Account = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <>
      <Header />

      <div className="account-container">
        <h1 className="heading">Account</h1>

        <hr />

        <div className="details-container">
          <p className="label">Member ship</p>

          <div>
            <p>user@gmail.com</p>
            <p>Password</p>
          </div>
        </div>

        <hr />

        <div className="details-container">
          <p className="label">Plan details </p>

          <div className="plan-container">
            <p>Premium</p>
            <p className="plan-type">Ultra HD</p>
          </div>
        </div>

        <hr />
      <div className="logout-container">
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </div>
      </div>
      <Footer />
    </>
  )
}

export default Account
