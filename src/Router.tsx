import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PortfolioApp from './portfolio/PorfolioApp'
import YouPlayerApp from './yourplayer/YourPlayerApp'
import YourMusicApp from './yourmusic/YourMusicApp'
import YourPlayerPrivacy from './pages/YourPlayerPrivacy'
import YourMusicPrivacy from './pages/YourMusicPrivacy'

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/yourplayer/privacypolicy" element={<YourPlayerPrivacy />} />
        <Route path="/yourmusic/privacypolicy" element={<YourMusicPrivacy />} />
        <Route path="/yourplayer/*" element={<YouPlayerApp />} />
        <Route path="/yourmusic/*" element={<YourMusicApp />} />
        <Route path="/*" element={<PortfolioApp />} />
      </Routes>
    </BrowserRouter>
  )
}
