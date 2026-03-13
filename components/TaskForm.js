"use client"

import { useState } from "react"

export default function TaskForm({ addTask }) {

 const [title,setTitle] = useState("")

 const handleSubmit = (e) => {
  e.preventDefault()
  addTask(title)
  setTitle("")
 }

 return (

  <form onSubmit={handleSubmit} className="flex gap-2 mb-5">

   <input
    className="border p-2"
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
   />

   <button className="bg-black text-white px-4">
    Add
   </button>

  </form>

 )

}