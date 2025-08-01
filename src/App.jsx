import './css/App.css'
import { Route, Routes } from 'react-router-dom'
import MovieCard from './components/MovieCard'
import Favorites from './pages/favorites'
import Home from './pages/Home'
import Navbar from './components/Navbar'


function App() {


  return (
    <>
    <Navbar />
     <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieCard />} />
         <Route path="/favorites" element={<Favorites />} />
      </Routes>
     </main>
    </>
  )
}

export default App
