import React from 'react'
import LandingPage from './pages/LandingPage'
import { Route, Routes } from 'react-router-dom'
import { Motivation } from './pages/Motivation'
// import TaskManage from './pages/TaskManage'
import TaskManage from './pages/TaskManage'
// import { r } from './pages/DailyPlanner'
import Routine from './pages/DailyPlanner'

const App = () => {
  return (
    <div className='container h-full w-ful'>
      <Routes>
        <Route path='/' element={<LandingPage />}/>
        <Route path='/motivation' element={<Motivation />} />
        <Route path='/taskManage' element={<TaskManage/>}/>
        <Route path='/DailyPlanner' element={<Routine/>}/>
      </Routes>
    </div>
  )
}

export default App