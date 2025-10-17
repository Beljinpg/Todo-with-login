import React, { useEffect, useState } from 'react'
import Header from "../components/Header"
import AddTask from "../components/AddTask"
import ShowTask from "../components/ShowTask"

const Home = ({checkLogin}) => {
  const [tasklist, setTasklist] =useState(JSON.parse(localStorage.getItem("tasklist")) || []);
   const [task, setTask] = useState({})

   useEffect(()=>{
    localStorage.setItem("tasklist",JSON.stringify(tasklist));
   },[tasklist])
  return (
    <div className='min-h-screen bg-blue-50'>
       <Header checkLogin={checkLogin}/>
      <AddTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
      <ShowTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
    </div>
  )
}

export default Home