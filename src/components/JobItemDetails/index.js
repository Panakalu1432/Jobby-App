import {Link} from 'react-router-dom'

import {TiStar} from 'react-icons/ti'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobItemDetails = props => {
  const {jobApplication} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    packagePerAnnum,
    location,
    rating,
    id,
    title,
  } = jobApplication

  return (
    <Link to={`/jobs/${id}`} className="jobDel-link">
      <li className="jobDel-card">
        <div className="jobDel-profile-container">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="jobDel-profile"
          />
          <div>
            <h1 className="jobDel-title">{title}</h1>
            <div className="jobDel-profile-rating">
              <TiStar className="jobDel-fav-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>
        <div className="jobDel-location-card">
          <div className="jobDel-profile-rating">
            <div className="jobDel-profile-rating">
              <MdLocationOn />
              <p>{location}</p>
            </div>
            <div className="jobDel-profile-rating">
              <BsBriefcaseFill />
              <p>{employmentType}</p>
            </div>
          </div>
          <p>{packagePerAnnum}</p>
        </div>
        <hr />
        <h1>Description</h1>
        <p>{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobItemDetails
