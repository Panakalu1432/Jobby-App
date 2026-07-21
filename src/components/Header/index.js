import {Link, withRouter, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const logoutButton = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    console.log(props)
    history.replace('/login')
  }

  return (
    <>
      {' '}
      <div className="header-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="home-header-img"
          />
        </Link>
        <ul className="home-content-card">
          <Link to="/" className="header-content">
            <li>
              <h1>Home</h1>
            </li>
          </Link>
          <Link to="/jobs" className="header-content">
            <li>
              {' '}
              <h1>Jobs</h1>
            </li>
          </Link>
        </ul>
        <button type="button" onClick={logoutButton}>
          Logout
        </button>
      </div>
    </>
  )
}
export default withRouter(Header)
