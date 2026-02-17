import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [count,setCount] = useState(0)
  function handlePlusClick () {
    setCount(count + 1)
    setCount((c) => {return c + 1})
    // setTimeout(() => {
    //   alert("second call of set state")
    //   setCount(count+1)
    // },2000)
    
  }
  

  return (

    <div className='App'>
      <h1>the count is : {count}</h1>
      <button onClick={handlePlusClick}>+</button>
    </div>

    
  ) 
}

export default App
