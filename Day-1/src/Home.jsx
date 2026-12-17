import React from 'react'
import { useState } from 'react'

const Home = () => {
  const [count,setCount] = useState(0);


  function add (){
    setCount
  }
  return (
    <div>
      this is home
    </div>
  )
}

export default Home
