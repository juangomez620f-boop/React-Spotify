import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Songs from './pages/Songs'
import SongDetail, { songLoader } from './pages/SongDetail'
import AddSong from './pages/AddSong'
import EditSong from './pages/EditSong'
import Favorites from './pages/Favorites'
import Stats from './pages/Stats'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'songs', element: <Songs /> },
      { path: 'songs/:id', element: <SongDetail />, loader: songLoader },
      { path: 'add-song', element: <AddSong /> },
      { path: 'edit-song/:id', element: <EditSong /> },
      { path: 'favorites', element: <Favorites /> },
      { path: 'stats', element: <Stats /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

const App = () => <RouterProvider router={router} />

export default App
