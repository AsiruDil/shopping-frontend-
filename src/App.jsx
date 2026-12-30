
import './App.css'
import { ToastBar, Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import LoginRegisterPage from './pages/loginRegisterPage'
import AdminPage from './pages/adminPage'
import HomePage from './pages/homePage'
import { CartProvider } from './context/CartContext'
import { GoogleOAuthProvider } from '@react-oauth/google'
//104316416346-9mdpc0iq9b3cn3270ttmgonu44kt568u.apps.googleusercontent.com


function App() {


  return (
    <GoogleOAuthProvider clientId='104316416346-9mdpc0iq9b3cn3270ttmgonu44kt568u.apps.googleusercontent.com'>
    <div className='w-full min-h-screen flex  bg-primary text-secondary font-heading'>
      <Toaster position='top-right'/>
      <CartProvider>
      <Routes>
        <Route path='/login_register/*' element={<LoginRegisterPage/>} />
        <Route path="/admin/*" element={<AdminPage/>}/>
        <Route path="/*" element={<HomePage/>}/>
      </Routes>
      </CartProvider>
    </div>
    </GoogleOAuthProvider>
  )
}

export default App
