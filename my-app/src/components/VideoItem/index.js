import { useState, useEffect, useContext } from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import { TailSpin } from 'react-loader-spinner'
import { RiMenuAddFill } from 'react-icons/ri'
import { BiDislike, BiLike } from 'react-icons/bi'
import { useParams } from 'react-router-dom'

import SideBar from '../SideBar'
import Header from '../Header'
import DarkTheme from '../../context/DarkTheme'
import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    loading: 'LOADING',
}

const VideoItem = () => {
    const [statusState, setStatusState] = useState(apiStatusConstants.initial)
    const [videoDetails, setVideoDetails] = useState({})
    const { id } = useParams()
    const { onClickSaveButton } = useContext(DarkTheme)

    useEffect(() => {
        getItemDetails()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const getItemDetails = async () => {
        setStatusState(apiStatusConstants.loading)

        const jwtToken = Cookies.get('jwtToken')

        const options = {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        const url = `https://apis.ccbp.in/videos/${id}`
        const response = await fetch(url, options)

        if (response.ok) {
            const data = await response.json()
            const details = data.video_details
            console.log(details)
            const updatedData = {
                id: details.id,
                title: details.title,
                videoUrl: details.video_url,
                viewCount: details.view_count,
                publishedAt: details.published_at,
                description: details.description,
                thumbnailUrl: details.thumbnail_url,
                channel: {
                    name: details.channel.name,
                    profileImageUrl: details.channel.profile_image_url,
                    subscriberCount: details.channel.subscriber_count,
                },
            }

            setVideoDetails(updatedData)
            setStatusState(apiStatusConstants.success)
        } else {
            setStatusState(apiStatusConstants.failure)
        }
    }

    const loadingView = () => (
        <div className="loader-container">
            <TailSpin height="50" width="50" color="#4f46e5" />
        </div>
    )

    const failureView = () => (
        <div className="failure-container">
            <h1>Oops! Something went wrong</h1>
            <p>Unable to load the video. Please try again.</p>
            <button type="button" className="retry-button" onClick={getItemDetails}>
                Retry
            </button>
        </div>
    )

    const successView = () => {
        const { title, videoUrl, viewCount, publishedAt, description, channel } =
            videoDetails
        console.log(videoDetails)    

        const onClickSave = () => {
            onClickSaveButton({ ...videoDetails })
        }

        return (
            <div className="video-content">
                
                    <div className="video-player-wrapper">
                        <ReactPlayer className="react-player" width="100%" height="100%" url={videoUrl} controls/>
                    </div>
                

                <h1 className="video-title">{title}</h1>

                <div className="divider">
                    <div className="views-and-date">
                        <p>
                            {viewCount} views • {publishedAt}
                        </p>
                    </div>

                    <div className="divider1">
                        <button type="button" className="box">
                            <BiLike />
                            <p>Like</p>
                        </button>
                        <button type="button" className="box">
                            <BiDislike />
                            <p>Dislike</p>
                        </button>

                        <button className="box" type="button" onClick={onClickSave}>
                            <RiMenuAddFill />
                            <p>Save</p>
                        </button>
                    </div>
                </div>

                <hr className="separator" />

                <div className="channel-section">
                    <img
                        src={channel.profileImageUrl}
                        alt="channel logo"
                        className="channel-logo"
                    />
                    <div>
                        <h3 className="channel-name">{channel.name}</h3>
                        <p className="subscribers">{channel.subscriberCount} subscribers</p>
                        <p className="description">{description}</p>
                    </div>
                </div>
            </div>
        )
    }

    const renderApiStatus = () => {
        switch (statusState) {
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
        <div className="videoItemMainContainer">
            <Header />
            <div className="videoItemSubContainer">
                <SideBar />
                <div className="videoItemContent">{renderApiStatus()}</div>
            </div>
        </div>
    )
}

export default VideoItem
