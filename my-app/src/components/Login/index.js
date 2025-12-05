import { Component } from 'react'
import { Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
    state = {
        username: '',
        password: '',
        showPasswordError: false,
        errorMsg: '',
        showPassword: false,
        shouldRedirect: false,
    }

    onSubmitFailure = errorMsg => {
        this.setState({ showPasswordError: true, errorMsg })
    }

    onSubmitSuccess = jwtToken => {
        Cookies.set('jwtToken', jwtToken, { expires: 30 })
        this.setState({ shouldRedirect: true })
    }

    onToggleCheckbox = () => {
        const { showPassword } = this.state
        this.setState(preState => ({ showPassword: !showPassword }))
    }

    onClickLoginButton = async event => {
        event.preventDefault()
        const url = 'https://apis.ccbp.in/login'
        const { username, password } = this.state
        const userData = { username, password }
        const options = {
            method: 'POST',
            body: JSON.stringify(userData),
        }
        const response = await fetch(url, options)
        if (response.ok === true) {
            const data = await response.json()
            this.onSubmitSuccess(data.jwt_token)
        } else {
            const data = await response.json()
            this.onSubmitFailure(data.error_msg)
        }
    }

    onChangeUsername = event => {
        this.setState({ username: event.target.value })
    }

    onChangePassword = event => {
        this.setState({ password: event.target.value })
    }

    render() {
        const { showPasswordError, errorMsg, showPassword, shouldRedirect } = this.state
        const jwtToken = Cookies.get('jwtToken')
        if (jwtToken !== undefined || shouldRedirect) {
            return <Navigate to="/" />
        }

        return (
            <div className="div">
                <form onSubmit={this.onClickLoginButton} className="div1">
                    <img
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="img"
                        className="img1"
                    />
                    <br />
                    <div className="div2">
                        <label htmlFor="username">USERNAME</label>
                        <br />
                        <input
                            onChange={this.onChangeUsername}
                            className="password"
                            placeholder="Username"
                            id="username"
                        />
                    </div>
                    <br />
                    <div className="div3">
                        <label htmlFor="password">PASSWORD</label>
                        <br />
                        <input
                            className="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="PASSWORD"
                            id="password"
                            onChange={this.onChangePassword}
                        />
                    </div>
                    <br />
                    <div className="div4">
                        <input onChange={this.onToggleCheckbox} type="checkbox" />
                        <span>Show Password</span>
                    </div>
                    <br />
                    <button className="btn" type="submit">
                        Login
                    </button>
                    {showPasswordError && <p>{errorMsg}</p>}
                </form>
            </div>
        )
    }
}

export default Login
