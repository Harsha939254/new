import { Component } from 'react'
import { Link } from 'react-router-dom'
import { TailSpin } from 'react-loader-spinner'
import Cookies from 'js-cookie'
import { IoClose } from 'react-icons/io5'
import { IoMdSearch } from 'react-icons/io'
import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    loading: 'LOADING',
}

class VideoItemDetailsRoute extends Component {
    state = {
        videosList: [],
        statusState: apiStatusConstants.initial,
        search: '',
        closeButtonClicked: false,
    }

    componentDidMount() {
        this.getVideoDetails()
    }

    getVideoDetails = async () => {
        const { search } = this.state
        this.setState({ statusState: apiStatusConstants.loading })

        const jwtToken = Cookies.get('jwtToken')
        const url = `https://apis.ccbp.in/videos/all?search=${search}`

        const options = {
            method: 'GET',
            headers: { Authorization: `Bearer ${jwtToken}` },
        }

        const response = await fetch(url, options)

        if (response.ok) {
            const data = await response.json()

            const updatedData = data.videos.map(eachItem => ({
                id: eachItem.id,
                title: eachItem.title,
                thumbnailUrl: eachItem.thumbnail_url,
                viewCount: eachItem.view_count,
                publishedAt: eachItem.published_at,
                channel: {
                    name: eachItem.channel.name,
                    profileImageUrl: eachItem.channel.profile_image_url,
                },
            }))

            this.setState({
                videosList: updatedData,
                statusState: apiStatusConstants.success,
            })
        } else {
            this.setState({ statusState: apiStatusConstants.failure })
        }
    }

    successView = () => {
        const { videosList } = this.state

        return (
            <ul className="videosList">
                {videosList.map(each => (
                    <li key={each.id} className="videoCard">
                        <Link to={`/videos/${each.id}`} className="videoLink">
                            <img
                                src={each.thumbnailUrl}
                                alt="video thumbnail"
                                className="videoThumbnail"
                            />

                            <div className="videoDetails">
                                <img
                                    src={each.channel.profileImageUrl}
                                    alt="channel logo"
                                    className="channelLogo"
                                />

                                <div className="videoMeta">
                                    <p className="videoTitle">{each.title}</p>
                                    <p className="channelName">{each.channel.name}</p>

                                    <div className="statsRow">
                                        <p className="videoViews">{each.viewCount} views</p>
                                        <p className="publishedAt">• {each.publishedAt}</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        )
    }

    failureView = () => (
        <div className="no-results-container">
            <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
                alt="failure view"
                className="no-results-image"
            />
            <h1 className="no-results-heading">Something went wrong</h1>
            <p className="no-results-description">Please try again later.</p>
            <button className="retry-btn" onClick={this.onClickRetry}>
                Retry
            </button>
        </div>
    )

    loadingView = () => (
        <div className="loader-container" data-testid="loader">
            <TailSpin height="50" width="50" color="#4f46e5" />
        </div>
    )

    renderApiStatus = () => {
        const { statusState } = this.state

        switch (statusState) {
            case apiStatusConstants.loading:
                return this.loadingView()
            case apiStatusConstants.success:
                return this.successView()
            case apiStatusConstants.failure:
                return this.failureView()
            default:
                return null
        }
    }

    renderNoItemsFound = () => (
        <div className="no-results-container">
            <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                alt="no videos"
                className="no-results-image"
            />

            <h1 className="no-results-heading">No Search results found</h1>

            <p className="no-results-description">
                Try different keywords or remove search filter
            </p>

            <button className="retry-btn" onClick={this.onClickRetry}>
                Retry
            </button>
        </div>
    )

    onKeyDown = event => {
        if (event.key === 'Enter') {
            this.getVideoDetails()
        }
    }

    onChangeSearchInput = event => {
        this.setState({ search: event.target.value })
    }

    onClickRetry = () => {
        this.setState({ search: '' }, this.getVideoDetails)
    }

    onClickToggleBanner = () =>
        this.setState(prevState => ({
            closeButtonClicked: !prevState.closeButtonClicked,
        }))

    renderPremiumBanner = () => {
        return (
            <div className="premiumBanner">
                <div className="topRow">
                    <img
                        src={'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'}
                        alt="nxt watch logo"
                        className="premiumLogo"
                    />
                    <IoClose onClick={this.onClickToggleBanner} className="closeIcon" />
                </div>
                <p className="premiumText">
                    Buy Nxt Watch Premium prepaid plans with UPI
                </p>
                <button type="button" className="premiumButton">
                    GET IT NOW
                </button>
            </div>
        )
    }

    render() {
        const { statusState, videosList, search, closeButtonClicked } = this.state
        return (
            <div className={`videoPageWrapper`}>
                <div className='videoPageContainer'>
                    <div className="bannerWrapper">
                        {!closeButtonClicked && this.renderPremiumBanner()}
                    </div>

                    <div className="searchContainer">
                        <input
                            value={search}
                            onChange={this.onChangeSearchInput}
                            onKeyDown={this.onKeyDown}
                            type="search"
                            placeholder="Search"
                            className='searchInput'
                        />

                        <button
                            onClick={this.getVideoDetails}
                            className="searchBtn"
                            type="button"
                        >
                            <IoMdSearch className="searchIcon" />
                        </button>
                    </div>

                    {statusState === apiStatusConstants.success &&
                        videosList.length === 0
                        ? this.renderNoItemsFound()
                        : this.renderApiStatus()}
                </div>
            </div>
        )
    }
}

export default VideoItemDetailsRoute
