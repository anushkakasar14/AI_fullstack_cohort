
import './App.css'
import {Home} from './components/Home'
import Userdata from './components/Userdata'
import {BrowserRouter,Routes,Route} from "react-router-dom"

const App=()=> {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/userdata" element={<Userdata />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
