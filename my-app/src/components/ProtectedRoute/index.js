import Cookies from 'js-cookie'
import { Navigate } from 'react-router-dom'
import Header from '../Header'

const ProtectedRoute = ({ children }) => {
    const jwtToken = Cookies.get('jwtToken')
    if (jwtToken === undefined) {
        return <Navigate to="/login" />
    }
    return (
        <>
            <Header />
            {children}
        </>
    )
}

export default ProtectedRoute
