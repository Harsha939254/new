




import { HiFire } from 'react-icons/hi'
import DarkTheme from '../../context/DarkTheme'
import Header from '../Header'
import SideBar from '../SideBar'
import './index.css'

const SavedVideos = () => (
  <DarkTheme.Consumer>
    {value => {
      const { savedList } = value

      return (
        <div className="saved-videos-route">
          <Header />
          <SideBar />
          <div className="saved-videos-content">
            {savedList.length > 0 ? (
              <>
                <div className="saved-videos-banner">
                  <div className="saved-videos-icon-container">
                    <HiFire className="saved-videos-icon" />
                  </div>
                  <h1 className="saved-videos-heading">Saved Videos</h1>
                </div>
                <ul className="saved-videos-list">
                  {savedList.map(eachItem => (
                    <li key={eachItem.id} className="saved-video-item">
                      <img
                        src={eachItem.thumbnailUrl}
                        alt="video thumbnail"
                        className="saved-video-thumbnail"
                      />
                      <div className="saved-video-details">
                        <h1 className="saved-video-title">{eachItem.title}</h1>
                        <p className="saved-video-channel">
                          {eachItem.channel.name}
                        </p>
                        <p className="saved-video-stats">
                          {eachItem.viewCount} views • {eachItem.publishedAt}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="no-saved-videos-view">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                  className="no-saved-videos-image"
                />
                <h1 className="no-saved-videos-heading">
                  No saved videos found
                </h1>
                <p className="no-saved-videos-description">
                  You can save your videos while watching them
                </p>
              </div>
            )}
          </div>
        </div>
      )
    }}
  </DarkTheme.Consumer>
)
export default SavedVideos
