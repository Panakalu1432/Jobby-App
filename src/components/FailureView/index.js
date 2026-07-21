import Header from '../Header'
import './index.css'

const FailureView = props => {
  const {getJobDetailsOf} = props
  const reloadOf = () => {
    getJobDetailsOf()
  }
  return (
    <div>
      <Header />
      <div className="failureView-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
        />
        <h1>Oops! Something Went Wrong</h1>
        <p>We cannot seem to find the page you are looking for</p>
        <button className="failureView-btn" onClick={reloadOf}>
          Retry
        </button>
      </div>
    </div>
  )
}

export default FailureView
