import Header from '../Header'
import SideBar from '../SideBar'
import VideoItemDetailsRoute from '../VideoItemDetailsRoute'
import './index.css'
const Home=()=>{
    return(
        <div>
            <Header/>
            <SideBar/>
            <div className='home'>
                <VideoItemDetailsRoute/>
            </div>
        </div>
    )
}

export default Home