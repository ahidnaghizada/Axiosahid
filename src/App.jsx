import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'
import Home from './companents/Home'
import Mehsul from './companents/Mehsul'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/product/:id' element={<Mehsul/>} />
      </Routes>
    </Router>
  )
}

export default App