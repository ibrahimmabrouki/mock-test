import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './pages/login/login'
import HomePage from './pages/homePage/homePage'
import { Routes, Route } from "react-router-dom"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* this is not the best practice since in real project i should go to the home page 
      and their i will check if the user presents or not and based on that if the user i not authenitcated then i need to redirect to the login Page
      sometime in case of authenitcation token it we need to implement a method that refreshs the access token incase it was expired and in case the refersh token is also expired i need to redirect the user to the login page to load the user data
      but for the sake of testing i will do it this way */}
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App
