import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup';
import Login from './pages/Login';
import ForgotPassword from './pages/forgotpassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from "./pages/dashboard";

function App() {
  return (
   <Router>
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path='/login' element={<Login />} />
      <Route path='/forgotpassword' element={<ForgotPassword />} />
      <Route path='/resetpassword/:token' element={<ResetPassword />} />
      <Route path='/dashboard' element={<Dashboard />} />
    </Routes>
   </Router>
  )
}

export default App
