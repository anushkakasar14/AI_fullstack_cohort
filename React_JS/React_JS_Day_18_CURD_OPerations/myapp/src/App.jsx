import React from 'react'
import {BrowserRouter,Routes, Route} from 'react-router-dom'
import Home from './components/home'
import Userdata from './components/userdata'

const App = () => {
  return (
  <>
  
  <BrowserRouter>

      <Routes>

              <Route path='/' element={<Home/>}/>
              <Route path='/userdata' element={<Userdata/>}/>


              {/* fallback routing */}
              <Route path='*' element={<Home/>}/>


              <Route path='/Edit' element={<Edit/>}/>

      </Routes>

  </BrowserRouter>
  
  </>
  )
}

export default App