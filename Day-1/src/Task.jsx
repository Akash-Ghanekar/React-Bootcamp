import React from 'react'

const Task = () => {
    const taskArr = ['meeting','lectures','session'];
  return (
    <div>
      <h1>Task Manager</h1>
      <input type="text"  placeholder='Enter your task'/>
      <button>Add task</button>
      <h2>My Task</h2>
      {taskArr.map((task)=>{
        return <li>{task}</li>
      }
    )}
    </div>
  )
}

export default Task
