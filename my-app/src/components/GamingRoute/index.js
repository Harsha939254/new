import { useState, useEffect } from 'react'
import { TailSpin } from 'react-loader-spinner'
import { Link } from 'react-router-dom'
import { SiYoutubegaming } from 'react-icons/si'
import Cookies from 'js-cookie'
import Header from '../Header'
import SideBar from '../SideBar'

import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    loading: 'LOADING',
}

const GamingRoute = () => {
    const [gamingVideos, setGamingVideos] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

    useEffect(() => {
        getGamingVideos()
    }, [])

    const getGamingVideos = async () => {
        setApiStatus(apiStatusConstants.loading)
        const url = 'https://apis.ccbp.in/videos/gaming'
        const jwtToken = Cookies.get('jwtToken')

        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        const response = await fetch(url, options)

        if (response.ok) {
            const data = await response.json()

            const updated = data.videos.map(each => ({
                id: each.id,
                title: each.title,
                thumbnailUrl: each.thumbnail_url,
                viewCount: each.view_count,
            }))

            setGamingVideos(updated)
            setApiStatus(apiStatusConstants.success)
        } else {
            setApiStatus(apiStatusConstants.failure)
        }
    }

    const loadingView = () => (
        <div className="loader-container">
            <TailSpin height={50} width={50} color="#4f46e5" visible />
        </div>
    )

    const failureView = () => (
        <div className="failure-container">
            <h1>Oops! Something went wrong</h1>
            <p>Unable to load the video. Please try again.</p>
            <button type="button" onClick={getGamingVideos}>
                Retry
            </button>
        </div>
    )

    const successView = () => (
        <ul className="gaming-list">
            {gamingVideos.map(each => (
                <li key={each.id} className="gaming-item">
                    <Link to={`/videos/${each.id}`} className="gaming-link">
                        <img
                            src={each.thumbnailUrl}
                            alt="gaming thumbnail"
                            className="gaming-thumbnail"
                        />
                        <h1 className="gaming-title">{each.title}</h1>
                        <p className="gaming-views">{each.viewCount} Watching Worldwide</p>
                    </Link>
                </li>
            ))}
        </ul>
    )

    const renderApiStatus = () => {
        switch (apiStatus) {
            case apiStatusConstants.loading:
                return loadingView()
            case apiStatusConstants.success:
                return successView()
            case apiStatusConstants.failure:
                return failureView()
            default:
                return null
        }
    }

    return (
        <div className="gaming-wrapper">
            <Header />
            <SideBar />
            <div className="gaming-content">
                <div className="gaming-banner">
                    <div className="gaming-icon-container">
                       <SiYoutubegaming className="gaming-icon" />
                    </div>
                    <h1 className="gaming-banner-title">Gaming</h1>
                </div>
                {renderApiStatus()}
            </div>
        </div>
    )
}

export default GamingRoute
