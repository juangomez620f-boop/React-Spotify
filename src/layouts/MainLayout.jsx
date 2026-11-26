import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import PlayerBar from '../components/PlayerBar'

const MainLayout = () => (
  <div className="min-h-screen bg-spotify-base">
    <Sidebar />
    <main className="lg:ml-64 min-h-screen pb-24">
      <TopBar />
      <div className="px-4 sm:px-6 pb-10">
        <Outlet />
      </div>
    </main>
    <PlayerBar />
    <ToastContainer position="bottom-right" theme="dark" toastStyle={{ backgroundColor: '#282828', color: '#fff', marginBottom: '80px' }} />
  </div>
)

export default MainLayout
