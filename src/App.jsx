import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Events from './Pages/Events'
import Resource from './Pages/Resource'
import Contact from './Pages/Contact'
import Login from './components/Login'
import Signup from './components/SingUp'
import ProtectedRoute from './context/ProtectedRoutes'
import Register from './components/Register'
import ForgotPassword from './components/ForgotPassword'
 

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
          <Route
          path="/events"
          element={
            <ProtectedRoute>
              <Events />
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={
  <ProtectedRoute>
    <Register />
  </ProtectedRoute>
} />
        <Route path='/resource' element={<Resource/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/forgot-password' element={<ForgotPassword />} />
        {/* <Route path='/admin' element={<Admine/>}/>
        <Route path='/addEvent' element={<AddEvents/>}/>
        <Route path='/eventList' element={<EventList/>}/> */}
      </Routes>
    </Router>
  )
}

export default App
