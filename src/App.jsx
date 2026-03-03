import { useState } from 'react'
import './App.css'
import { useBridge, useRegister } from 'crosshook'

function App() {
  const [count, setCount] = useState(0)
  const {call}= useBridge()
  useRegister('setCount', setCount)
  return (
    <>
      <button onClick={() => {
        call('setCount', count + 1)
      }}>count is {count}</button>
    </>
  )
}

export default App
