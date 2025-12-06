import { useState, useEffect } from 'react'
import { TailSpin } from 'react-loader-spinner'
import { Link } from 'react-router-dom'
import { HiFire } from 'react-icons/hi'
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

const TrendingRoute = () => {
    const [trendingVideos, setTrendingVideos] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

    useEffect(() => {
        getTrendingVideos()
    }, [])

    const getTrendingVideos = async () => {
        setApiStatus(apiStatusConstants.loading)
        const url = "https://apis.ccbp.in/videos/trending"
        const jwtToken = Cookies.get("jwtToken")
        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${jwtToken}`
            }
        }
        const response = await fetch(url, options)
        if (response.ok) {
            const data = await response.json()
            const updatedData = data.videos.map((each) => ({
                id: each.id,
                title: each.title,
                thumbnailUrl: each.thumbnail_url,
                channel: {
                    name: each.channel.name,
                    profileImage: each.channel.profile_image,
                },
                viewCount: each.view_count,
                publishedAt: each.published_at,
            }))
            setTrendingVideos(updatedData)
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
            <button type="button" onClick={getTrendingVideos}>
                Retry
            </button>
        </div>
    )
    const successView = () => (
        <div className="trending-content-container">
            <div className="trending-banner">
                <div className="trending-icon-container">
                    <HiFire className="trending-icon" />
                </div>
                <h1 className="trending-banner-title">Trending</h1>
            </div>
            <ul className="trending-list">
                {trendingVideos.map((each) => (
                    <li key={each.id} className="trending-item">
                        <Link to={`/videos/${each.id}`} className="trending-link">
                            <img src={each.thumbnailUrl} alt="trending thumbnail" className="trending-thumbnail" />
                            <div className="trending-details">
                                <h1 className="trending-title">{each.title}</h1>
                                <p className="trending-channel">{each.channel.name}</p>
                                <p className="trending-stats">{each.viewCount} views • {each.publishedAt}</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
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
        <div className="trending-route">
            <Header />
            <SideBar />
            <div className="trending-content">
                {renderApiStatus()}
            </div>
        </div>
    )
}

export default TrendingRoute