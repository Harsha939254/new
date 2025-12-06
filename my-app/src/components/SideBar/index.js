import { Link, useLocation } from 'react-router-dom'
import { MdHome } from 'react-icons/md'
import { FaFire } from 'react-icons/fa'
import { SiYoutubegaming } from 'react-icons/si'
import { RiSaveLine } from 'react-icons/ri'
import './index.css'

const SideBar = () => {
  const location = useLocation()
  const { pathname } = location
  const activeTab = pathname

  return (
    <div
      className='sidebar-container'
    >
      <div className="menu-section">
        <Link to="/" className={`sidebar-item ${activeTab === '/' ? 'active' : ''}`}>
          <MdHome className={`icon ${activeTab === '/' ? 'active-icon' : ''}`} />
          <p>Home</p>
        </Link>

        <Link to="/trending" className={`sidebar-item ${activeTab === '/trending' ? 'active' : ''}`}>
          <FaFire className={`icon ${activeTab === '/trending' ? 'active-icon' : ''}`} />
          <p>Trending</p>
        </Link>

        <Link to="/gaming" className={`sidebar-item ${activeTab === '/gaming' ? 'active' : ''}`}>
          <SiYoutubegaming className={`icon ${activeTab === '/gaming' ? 'active-icon' : ''}`} />
          <p>Gaming</p>
        </Link>

        <Link to="/saved" className={`sidebar-item ${activeTab === '/saved' ? 'active' : ''}`}>
          <RiSaveLine className={`icon ${activeTab === '/saved' ? 'active-icon' : ''}`} />
          <p>Saved Videos</p>
        </Link>
      </div>

      <div className="bottom-section">
        <p className="pp">CONTACT US</p>

        <div className="social-icons">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
            alt="fb"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
            alt="tw"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
            alt="ln"
          />
        </div>

        <p className="p">
          Enjoy! Now you can see your channels and <br />
          recommendations!
        </p>
      </div>
    </div>
  )
}

export default SideBar
