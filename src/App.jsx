import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Sidebar from './components/sidebar/sidebar'
import Main from './components/main/main.jsx'

import React from 'react'

const App = () => {
  return (
    <>
       <Sidebar/>
       <Main/>
    </>
  )
}

export default App
