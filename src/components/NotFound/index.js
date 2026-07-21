import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

const NotFound = () => (
  <div>
    <Header />
    <Link to="/bad-path">
      <div className="NotFounds">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
            alt="not found"
          />
        </div>
        <h1>Page Not Found</h1>
        <p>we're sorry, the page you requested could not be found</p>
      </div>
    </Link>
  </div>
)

export default NotFound
