import { Component } from 'react'
import { Route, Routes ,Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import Login from './components/Login'
import Home from './components/Home'
import NotFound from './components/NotFound'
import DarkTheme from './context/DarkTheme'
import VideoItem from './components/VideoItem'
import SavedVideos from './components/SavedVideos'
import TrendingRoute from './components/TrendingRoute'
import GamingRoute from './components/GamingRoute'
class App extends Component {
  state={savedList:[]}

  onClickSaveButton = details => {
    this.setState(preState => ({
      savedList: [...preState.savedList, details],
    }))
  }

  render() {
    const jwtToken = Cookies.get('jwtToken')
    const {savedList}=this.state
    return (
      <DarkTheme.Provider value={{savedList,onClickSaveButton:this.onClickSaveButton}}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={jwtToken!==undefined?<Home/>:<Navigate to="/login"/>}/>
          <Route path="/saved" element={jwtToken!==undefined?<SavedVideos/>:<Navigate to="/login"/>}/>
          <Route path="/trending" element={jwtToken!==undefined?<TrendingRoute/>:<Navigate to="/login"/>}/>
          <Route path="/gaming" element={jwtToken!==undefined?<GamingRoute/>:<Navigate to="/login"/>}/>
          <Route path="/videos/:id" element={<VideoItem/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </DarkTheme.Provider>
    )
  }
}

export default App