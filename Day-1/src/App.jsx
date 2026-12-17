import React from 'react'
import Navbar from './Navbar';
import Home from './Home';
import Footer from './Footer';
import Task from './Task';
import StudentFrom from './StudentForm';
function App () {
  const a =10;
  const arr = [1,2,3];
  return (
    <div>
      <Navbar/>
      <Home/>
      <StudentFrom/>
      <Footer/>
      
    </div>
  )
}

export default App
