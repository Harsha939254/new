import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import { TiWeatherSunny } from 'react-icons/ti'
import './index.css'

const Header = () => {
    const navigate = useNavigate()

    const onClickLogout = () => {
        Cookies.remove('jwtToken')
        navigate('/login',{replace:true})
    }

    return (
        <div className="header-container">
            <div className="logo-section">
                <img
                    alt="logo"
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                    className="logo"
                />
            </div>

            <div className="right-section">
                <button type="button" className="theme-btn">
                    <TiWeatherSunny className="color" size={25} />
                </button>

                <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                    className="profile"
                />

                <button onClick={onClickLogout} className="logout-btn" type="button">
                    Logout
                </button>
            </div>
        </div>
    )
}

export default Header
