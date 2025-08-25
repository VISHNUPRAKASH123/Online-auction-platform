import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register';
import Userhome from './components/Userhome';
import Adminhome from './components/Adminhome'
import CreateAuction from './components/Createauction';
import ManageAuctions from './components/Manageauction';
import UserManagement from './components/UserManagement';
import AdminLayout from './components/AdminLayout';
import Winners from './components/Winners'
import ProtectedRoute from './components/ProtectedRoute';
import Winneradmin from './components/Winneradmin'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <Router>
      <Routes> 
        <Route path="/" element={<Home />} /> 
        <Route path="/login" element={<Login />} /> 
        <Route path="/register" element={<Register />} /> 
        <Route path="/Userhome" element={<ProtectedRoute role="user"><Userhome /></ProtectedRoute>} /> 
        <Route path="/create" element={<ProtectedRoute role="user"><CreateAuction /></ProtectedRoute>} />
        <Route path="/winners" element={<ProtectedRoute role="user"><Winners /></ProtectedRoute>} />


        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Adminhome />} />
        <Route path="user-management" element={<UserManagement />} />
        <Route path="manage-auctions" element={<ManageAuctions />} />
        <Route path="winners" element={<Winneradmin />} />
        </Route>


      </Routes>
    </Router>
    </>
  )
}

export default App
