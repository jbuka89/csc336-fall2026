import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function buttonClick(){
    setCount(count + 1);
  }

  return (
    <>
      <h1> Hello from App!</h1>
      <button onClick={buttonClick}>Click</button>
      {count}
    </>
  )
}

export default App
