import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../src/components/home'
import About from './components/about'
import Department from './components/department'


function App() {


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />} />
        <Route path='/department' element={<Department />} />
      </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
