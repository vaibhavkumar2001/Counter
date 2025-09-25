import { useState } from 'react'

import './App.css'
import  CustomCard  from './Components/Card'

function App() {
  const [ count,setCount ] = useState(0)

  const add = () => {
    let counter = count + 1
    setCount(counter)
  }

  const remove = () => {
    let counter = count - 1
    if(counter < 0) counter = 0
    setCount(counter)
  }

  let newObj = {
    username: "Vaibhav",
    Age: 21
  }
  return (
    <>
      <h2>This is My Counter: {count}</h2>
      <button onClick={add}>Increment</button>
      <br />
      <button onClick={remove}>Decrement</button>
      < CustomCard  myobj={newObj}/>
    </>
  )
}

export default App
