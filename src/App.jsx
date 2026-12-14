
import './App.css'
import { ToastBar, Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import LoginRegisterPage from './pages/loginRegisterPage'
import AdminPage from './pages/adminPage'
import HomePage from './pages/homePage'
import { CartProvider } from './context/CartContext'



function App() {


  return (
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
  )
}

export default App
