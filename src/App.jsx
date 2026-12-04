
import './App.css'
import { ToastBar, Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import LoginRegisterPage from './pages/loginRegisterPage'
import AdminPage from './pages/adminPage'



function App() {


  return (
    <div className='w-full h-screen flex justify-center bg-primary text-secondary font-heading'>
      <Toaster position='top-right'/>
      <Routes>
        <Route path='/login_register/*' element={<LoginRegisterPage/>} />
        <Route path="/admin/*" element={<AdminPage/>}/>
      </Routes>
    </div>
  )
}

export default App
