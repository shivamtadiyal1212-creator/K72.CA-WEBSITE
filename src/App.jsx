import { Route, Routes } from 'react-router'
import Home from './Pages/Home'
import Agence from './Pages/Agence'
import Project from './Pages/Project'
import Navbar from './Components/Navbar/Navbar'
import FullScreenNav from './Components/Navbar/FullScreenNav'




function App() {


  return (
    <div className='relative'>
      {/* z-[60] — above everything when open */}
      <FullScreenNav/>
      {/* z-[40] — always above page content */}
      <Navbar/>
      {/* Page content starts below navbar (navbar h ≈ 52px = h-13) */}
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/agence" element={<Agence/>}/>
          <Route path="/project" element={<Project/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
