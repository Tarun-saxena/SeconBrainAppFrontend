import { useState } from 'react'
import './App.css'
import { Button } from './components/button'
import { Card } from './components/card'
import { CreateContentModal } from './components/createContentModal'
import { ShareIcon } from './icons/Share'
import { XIcon } from './icons/x'
import { YoutubeIcon } from './icons/youtube'
import Signin from './pages/signin'
import Signup from './pages/signup'
import Home from './pages/home'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [modalOpen,setModalOpen]=useState(false
  );


  return (
    <Routes>
      <Route path="/" element={<Signup></Signup>}></Route>
      <Route path="/signin" element={<Signin></Signin>}></Route>
      <Route path="/signup" element={<Signup></Signup>}></Route>
      <Route path="/home" element={<Home></Home>}></Route>
 

    </Routes>
  )
}

export default App
