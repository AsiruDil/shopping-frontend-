import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { ToastBar } from 'react-hot-toast'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <ToastBar position='top-right'/>
      <h1 className='bg-amber-900'>hello world</h1>
    </div>
      </>
  )
}

export default App
