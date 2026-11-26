import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Songs from './pages/Songs'
import SongDetail from './pages/SongDetail'
import SongLoadError from './pages/SongLoadError'
import { getSongById } from './services/recipesApi'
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
      { path: 'songs/:id', element: <SongDetail />, errorElement: <SongLoadError />, loader: ({ params }) => getSongById(params.id) },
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
