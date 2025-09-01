import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './home'
import Login from './login'
import Register from './register'
//import './App.css'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Info from './info'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/home' element={<Home/>}></Route>
          <Route path='/' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/info' element={<Info/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
} 

export default App
