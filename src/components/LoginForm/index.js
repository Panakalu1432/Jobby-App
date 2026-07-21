import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect, Link} from 'react-router-dom'
import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    userFocus: false,
    passwordFocus: false,
    isError: false,
    errorMsg: '',
  }

  successfulSubmit = jwtToken => {
    console.log(123)
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props

    this.setState({isError: false, username: '', password: ''})

    history.replace('/')
  }

  failureStauts = errorMsg => {
    console.log(errorMsg)
    this.setState(prev => ({isError: !prev.isError, errorMsg}))
  }

  submittingForm = async event => {
    event.preventDefault()
    const {username, password} = this.state

    if (username !== '' && password !== '') {
      const userDetails = {username, password}
      const url = 'https://apis.ccbp.in/login'

      const options = {
        method: 'POST',
        body: JSON.stringify(userDetails),
      }

      console.log('bf')
      const response = await fetch(url, options)

      const data = await response.json()
      console.log(data)
      if (response.ok) {
        this.successfulSubmit(data.jwt_token)
      } else {
        this.failureStauts(data.error_msg)
      }
    } else {
      this.failureStauts('Enter Username And Password')
    }
  }

  blurInput = () => {
    const {username, password} = this.state
    if (username === '') {
      this.setState({userFocus: true})
    } else {
      this.setState({userFocus: false})
    }
  }

  blurPassword = () => {
    const {password} = this.state
    if (password === '') {
      this.setState({passwordFocus: true})
    } else {
      this.setState({passwordFocus: false})
    }
  }

  getUserInput = event => {
    this.setState({username: event.target.value})
  }

  getPassword = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const {
      username,
      password,
      userFocus,
      passwordFocus,
      isError,
      errorMsg,
    } = this.state

    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/login" />
    }
    return (
      <>
        <div className="login-bg-container">
          <div className="loginForm-card">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="loginForm-img"
            />
            <form onSubmit={this.submittingForm}>
              <div className="loginForm-input-card">
                <label htmlFor="inputUser">USERNAME</label>
                <input
                  id="inputUser"
                  type="text"
                  value={username}
                  onBlur={this.blurInput}
                  onChange={this.getUserInput}
                  className="loginForm-input"
                  placeholder="Username"
                />

                {userFocus && <p>Enter Username</p>}
              </div>
              <div className="loginForm-input-card">
                <label htmlFor="inputPassword">PASSWORD</label>
                <input
                  id="inputPassword"
                  type="password"
                  value={password}
                  onBlur={this.blurPassword}
                  onChange={this.getPassword}
                  className="loginForm-input"
                  placeholder="password"
                />
                {passwordFocus && <p>Enter Password</p>}
              </div>

              <button type="submit" className="loginForm-btn">
                Login
              </button>
              {isError && <p>{errorMsg}</p>}
            </form>
          </div>
        </div>
      </>
    )
  }
}

export default LoginForm
