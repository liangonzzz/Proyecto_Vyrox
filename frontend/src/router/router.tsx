import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from '../pages/Login/Principal/index'
import ForgotPassword from '../pages/Login/Olvide/forgotPassword'
import Register from '../pages/Login/Registro/register'
import ChangePassword from '../pages/Login/Cambiar/changePassword'
import Splash from '../pages/Splash/Splash'
import Home from '../pages/Home/home'
import ProfileSetup from '../pages/ProfileSetup/ProfileSetup'

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
      </Routes>
    </BrowserRouter>
  )
}