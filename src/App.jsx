import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Userlayout from './Components/Layout/Userlayout'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import Cardetails from './Pages/Cardetails'
import Authlayout from './Components/Layout/Authlayout'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Forgotpassword from './Pages/Forgotpassword'
import Verifyotp from './Pages/Verifyotp'
import Resetpassword from './Pages/Resetpassword'
import Profile from './Pages/Profile'
import Booking from './Pages/Booking'
import Mybooking from './Pages/Mybooking'
import Bookingdetails from './Pages/Bookingdetails'
import Mywishlist from './Pages/Mywishlist'
import Myreviews from './Pages/Myreviews'
import Notifications from './Pages/Notifications'
import NotFound from './Pages/Notfound'
import ProtectedRoute from './Components/common/Protectedroute'
import Payment from './Pages/Mypayments'
import PaymentSuccess from './Pages/PaymentSuccess'
import PaymentCancel from './Pages/PaymentCancel'
import MyPayments from './Pages/MyPayment'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  return (
     <Routes>
            <Route element={<Userlayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/cars" element={<Cars />} />
                <Route path="/cars/:carId" element={<Cardetails />} />
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
            </Route>
            <Route element={<Authlayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<Forgotpassword />} />
                <Route path="/verify-otp" element={<Verifyotp />} />
                <Route path="/reset-password" element={<Resetpassword />} />
            </Route>
            <Route element={<ProtectedRoute />}>
                <Route element={<Userlayout />}>
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/booking/:carId" element={<Booking />} />
                    <Route path="/my-bookings" element={<Mybooking />} />
                    <Route path="/booking-details/:bookingId" element={<Bookingdetails />} />
                    <Route path="/wishlist" element={<Mywishlist />} />
                    <Route path="/my-reviews" element={<Myreviews />} />
                    <Route path="/payment/:bookingId" element={<Payment />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                    <Route path="/my-payments" element={<MyPayments />} />
                   <Route path="/payment-cancel" element={<PaymentCancel />} />
                </Route>
            </Route>
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
        </Routes>
  )
}

export default App