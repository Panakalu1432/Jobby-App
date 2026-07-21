import {BsSearch} from 'react-icons/bs'
import React, {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import JobItemDetails from '../JobItemDetails'
import FailureView from '../FailureView'
import './index.css'
import Header from '../Header'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

// NEW: Added Locations List
const locationsList = [
  {label: 'Hyderabad', locationId: 'HYDERABAD'},
  {label: 'Bangalore', locationId: 'BANGALORE'},
  {label: 'Chennai', locationId: 'CHENNAI'},
  {label: 'Delhi', locationId: 'DELHI'},
  {label: 'Mumbai', locationId: 'MUMBAI'},
]

const apiStatus = {
  intial: 'INTIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProcess: 'IN_PROCESS',
}

const apiJobsListStatus = {
  intial: 'INTIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProcess: 'IN_PROCESS',
}

class Jobs extends Component {
  state = {
    profileDetails: {},
    jobsList: [],
    status: apiStatus.intial,
    jobsStatus: apiJobsListStatus.inProcess,
    jobSearchInput: '',
    employmentType: [],
    sortSalary: '',
    locations: [], // NEW: Track selected locations
    searchFailure: false,
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobDetailsOf()
  }

  getJobDetailsOf = async () => {
    const {
      profileDetails,
      jobSearchInput,
      employmentType,
      sortSalary,
      locations,
    } = this.state
    this.setState({jobsStatus: apiJobsListStatus.inProcess})

    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    // Backend query for employment type and salary
    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${sortSalary}&search=${jobSearchInput}`

    const response = await fetch(url, options)
    const data = await response.json()

    let formattedJobsData = data.jobs.map(each => ({
      companyLogoUrl: each.company_logo_url,
      employmentType: each.employment_type,
      jobDescription: each.job_description,
      packagePerAnnum: each.package_per_annum,
      location: each.location,
      rating: each.rating,
      id: each.id,
      title: each.title,
    }))

    // NEW: Frontend filtering for combined Location Logic
    if (locations.length > 0) {
      formattedJobsData = formattedJobsData.filter(job =>
        locations.some(loc =>
          job.location.toLowerCase().includes(loc.toLowerCase()),
        ),
      )
    }

    if (formattedJobsData.length !== 0) {
      if (response.ok) {
        this.setState({
          jobsList: formattedJobsData,
          jobsStatus: apiJobsListStatus.success,
          searchFailure: false,
        })
      } else {
        this.setState({jobsStatus: apiJobsListStatus.failure})
      }
    } else {
      this.setState({
        searchFailure: true,
        jobsStatus: apiJobsListStatus.intial,
      })
    }
  }

  getProfileDetails = async () => {
    this.setState({status: apiStatus.inProcess})

    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const formattedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({status: apiStatus.success, profileDetails: formattedData})
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  getCheckedValue = event => {
    this.setState(
      prev => ({
        employmentType: prev.employmentType.includes(event.target.value)
          ? prev.employmentType.filter(type => type !== event.target.value)
          : [...prev.employmentType, event.target.value],
      }),
      this.getJobDetailsOf,
    )
  }

  // NEW: Location Checkbox Handler
  getLocationValue = event => {
    this.setState(
      prev => ({
        locations: prev.locations.includes(event.target.value)
          ? prev.locations.filter(loc => loc !== event.target.value)
          : [...prev.locations, event.target.value],
      }),
      this.getJobDetailsOf,
    )
  }

  getChangeSortedvalue = event => {
    this.setState({sortSalary: event.target.value}, this.getJobDetailsOf)
  }

  sortingSalary = () => (
    <>
      <h1>Salary Range</h1>
      <ul className="ul-jobs-cardList">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId}>
            <input
              type="radio"
              id={`input ${each.salaryRangeId}`}
              name="sortSalary"
              value={each.salaryRangeId}
              onChange={this.getChangeSortedvalue}
            />
            <label htmlFor={`input ${each.salaryRangeId}`}>{each.label}</label>
          </li>
        ))}
      </ul>
    </>
  )

  sortingWorkTime = () => (
    <>
      <h1>Type Of Employment</h1>
      <ul className="ul-jobs-cardList">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId}>
            <label>
              <input
                type="checkbox"
                value={each.employmentTypeId}
                onChange={this.getCheckedValue}
              />{' '}
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  // NEW: Location sorting UI
  sortingLocations = () => (
    <>
      <h1>Locations</h1>
      <ul className="ul-jobs-cardList">
        {locationsList.map(each => (
          <li key={each.locationId}>
            <label>
              <input
                type="checkbox"
                value={each.label} // Value uses the label for string matching
                onChange={this.getLocationValue}
              />{' '}
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  profileView = profileDetail => (
    <div className="bg-profile-card">
      <img src={profileDetail.profileImageUrl} alt="profile" />
      <h1>{profileDetail.name}</h1>
      <p>{profileDetail.shortBio}</p>
    </div>
  )

  jobSearchInput = event => {
    this.setState({jobSearchInput: event.target.value}, this.getJobDetailsOf)
  }

  retryBtn = () => {
    this.setState(
      {
        jobSearchInput: '',
        jobsStatus: apiStatus.inProcess,
        searchFailure: false,
      },
      this.getJobDetailsOf,
    )
  }

  searchFailureOf = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
      <button type="button" onClick={this.retryBtn}>
        Retry
      </button>
    </div>
  )

  jobDetailsSuccessView = jobsList => {
    const {searchFailure} = this.state
    return (
      <>
        {searchFailure ? (
          this.searchFailureOf()
        ) : (
          <ul className="ul-jobs-cardList">
            {jobsList.map(each => (
              <JobItemDetails
                jobApplication={each}
                key={each.id}
                getJobDetailsOf={this.getJobDetailsOf}
              />
            ))}
          </ul>
        )}
      </>
    )
  }

  progressView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  failureViews = () => <FailureView />

  profileFailureViews = () => (
    <div>
      <button type="button" onClick={this.getProfileDetails}>
        Retry
      </button>
    </div>
  )

  successfullProfiltState = () => {
    const {status, profileDetails} = this.state
    switch (status) {
      case apiJobsListStatus.inProcess:
        return this.progressView()
      case apiJobsListStatus.failure:
        return this.profileFailureViews()
      case apiJobsListStatus.success:
        return this.profileView(profileDetails)
      default:
        return <h1>failure</h1>
    }
  }

  successfullJobState = () => {
    const {jobsStatus, jobsList} = this.state
    switch (jobsStatus) {
      case apiStatus.intial:
        return this.searchFailureOf()
      case apiStatus.inProcess:
        return this.progressView()
      case apiStatus.failure:
        return this.failureViews()
      case apiStatus.success:
        return this.jobDetailsSuccessView(jobsList)
      default:
        return null // FIXED: Compilation Error resolved here
    }
  }

  render() {
    const {searchInput} = this.state
    const token = Cookies.get('jwt_token')

    if (token === undefined) {
      return <Redirect to="/login" />
    }

    return (
      <>
        <Header />
        <div className="bg-successful-container">
          {/* NEW: Wrapped Sidebar elements in a class for sticky behavior */}
          <div className="sidebar-container">
            {this.successfullProfiltState()}
            <hr />
            <div>
              {this.sortingWorkTime()}
              <hr />
              {this.sortingSalary()}
              <hr />
              {/* NEW: Appended sorting Locations below Salary */}
              {this.sortingLocations()}
            </div>
          </div>
          <div className="jobs-apl-card">
            <div className="jobDel-profile-rating">
              <input
                type="search"
                value={searchInput}
                onChange={this.jobSearchInput}
                className="jobs-inputEl"
                placeholder="Search"
              />
              <button
                type="button"
                className="searchIcon"
                data-testid="searchButton"
              >
                <BsSearch />
              </button>
            </div>
            {this.successfullJobState()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
