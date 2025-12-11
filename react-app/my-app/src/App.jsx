import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/home'
import Body from './components/Body'
import Login from './components/login'




function App() {  
  return (
    <>
    <h1>welcome to react vite</h1>
   <Home/>
   <Body/>
   <Login/>
   </>
  )
}

export default App;
