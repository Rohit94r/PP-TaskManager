"use client"

import { useEffect,useState } from "react"
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"

export default function Home(){

 const [tasks,setTasks] = useState([])

 const fetchTasks = async() => {

  const res = await fetch("/api/tasks")
  const data = await res.json()

  setTasks(data)

 }

 useEffect(()=>{
  fetchTasks()
 },[])

 const addTask = async(title) => {

  await fetch("/api/tasks",{
   method:"POST",
   body:JSON.stringify({title})
  })

  fetchTasks()

 }

 const deleteTask = async(id) => {

  await fetch("/api/tasks/"+id,{
   method:"DELETE"
  })

  fetchTasks()

 }

 return(

  <div className="p-10">

   <h1 className="text-3xl font-bold mb-5">
    Task Manager
   </h1>

   <TaskForm addTask={addTask} />

   <TaskList tasks={tasks} deleteTask={deleteTask} />

  </div>

 )

}