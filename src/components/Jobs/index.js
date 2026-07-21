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
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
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
    searchFailure: false,
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobDetailsOf()
  }

  // getJobDetailsOf
  getJobDetailsOf = async () => {
    const {
      profileDetails,
      jobSearchInput,
      employmentType,
      sortSalary,
    } = this.state
    this.setState({jobsStatus: apiJobsListStatus.inProcess})

    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${sortSalary}&search=${jobSearchInput}`

    const response = await fetch(url, options)
    const data = await response.json()

    const formattedJobsData = await data.jobs.map(each => ({
      companyLogoUrl: each.company_logo_url,
      employmentType: each.employment_type,
      jobDescription: each.job_description,
      packagePerAnnum: each.package_per_annum,
      location: each.location,
      rating: each.rating,
      id: each.id,
      title: each.title,
    }))
    console.log(formattedJobsData)

    if (formattedJobsData.length !== 0) {
      if (response.ok) {
        this.setState({
          jobsList: formattedJobsData,
          jobsStatus: apiJobsListStatus.success,
        })
      } else {
        this.setState({jobsStatus: apiJobsListStatus.failure})
      }
    } else {
      this.setState(
        {searchFailure: true, jobsStatus: apiJobsListStatus.intial},
        this.jobDetailsSuccessView,
      )
    }
  }

  // companyLogoUrl,employmentType,jobDescription,packagePerAnnum,location, rating , id, title
  // getProfileDetails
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
    console.log(data)
    const formattedData = await {
      name: data.profile_details.name,
      profileImageUrl: data.profile_details.profile_image_url,
      shortBio: data.profile_details.short_bio,
    }

    if (response.ok) {
      this.setState({status: apiStatus.success, profileDetails: formattedData})
    } else {
      this.setState({status: apiStatus.failure})
    }
  }

  // getCheckedValue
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

  // getChangeSortedvalue
  getChangeSortedvalue = event => {
    this.setState({sortSalary: event.target.value}, this.getJobDetailsOf)
  }

  // sortingSalary

  sortingSalary = () => {
    const {sortSalary} = this.state
    return (
      <>
        <h1>Salary Range</h1>
        <ul>
          {salaryRangesList.map(each => (
            <li key={each.salaryRangeId}>
              <input
                type="radio"
                id={`input ${each.salaryRangeId}`}
                name="sortSalary"
                value={each.salaryRangeId}
                onChange={this.getChangeSortedvalue}
              />
              <label htmlFor={`input ${each.salaryRangeId}`}>
                {each.label}
              </label>
            </li>
          ))}
        </ul>
      </>
    )
  }

  // sortingWorkTime
  sortingWorkTime = () => (
    <>
      <h1>Type Of Employement</h1>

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

  // profileView

  profileView = profileDetail => (
    <div className="bg-profile-card">
      <img src={profileDetail.profileImageUrl} alt="profile" />
      <h1>{profileDetail.name}</h1>
      <p>{profileDetail.shortBio}</p>
    </div>
  )

  // jobSearchInput

  jobSearchInput = event => {
    this.setState({jobSearchInput: event.target.value}, this.getJobDetailsOf)
  }

  retryBtn = () => {
    this.setState(
      {searchInput: '', jobsStatus: apiStatus.inProcess},
      this.getProfileDetails,
    )
  }

  searchFailureOf = () => (
    <>
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
        />
        <h1>No Jobs Found</h1>
        <p>We could not find any jobs. Try other filters</p>
        <button type="button" onClick={this.retryBtn}>
          Retry
        </button>
      </div>
    </>
  )
  // jobDetailsSuccessView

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

  // getSuccessfulView
  getSuccessfulView = () => {
    const {
      profileDetails,
      status,
      searchInput,
      jobsList,
      sortSalary,
    } = this.state

    return (
      <>
        <Header />
        <div className="bg-successful-container">
          <div>
            {this.profileView(profileDetails)}
            <hr />
            <div>
              {this.sortingWorkTime()}
              <hr />
              {this.sortingSalary()}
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

            <ul className="ul-jobs-cardList" />
          </div>
        </div>
      </>
    )
  }

  progressView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  failureViews = () => (
    <>
      <FailureView />
    </>
  )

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
    }
  }

  render() {
    const {
      profileDetails,
      status,
      employmentType,
      searchInput,
      sortSalary,
    } = this.state
    console.log(employmentType)
    console.log(sortSalary)
    const token = Cookies.get('jwt_token')

    if (token === undefined) {
      return <Redirect to="/login" />
    }
    return (
      <>
        <Header />
        <div className="bg-successful-container">
          <div>
            {this.successfullProfiltState()}
            <hr />
            <div>
              {this.sortingWorkTime()}
              <hr />
              {this.sortingSalary()}
            </div>
          </div>
          <div>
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
