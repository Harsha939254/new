import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => {
    return (
        <div className="not-found-container">
            <div className="floating-shape shape-1"></div>
            <div className="floating-shape shape-2"></div>
            <div className="floating-shape shape-3"></div>

            <h1 className="not-found-number">404</h1>

            <div className="not-found-content">
                <h2 className="not-found-heading">Page Not Found</h2>
                <p className="not-found-description">
                    Oops! The page you're looking for doesn't exist.
                    It might have been moved or deleted.
                </p>
                <Link to="/" className="home-button">
                    Go Back Home
                </Link>
            </div>
        </div>
    )
}

export default NotFound