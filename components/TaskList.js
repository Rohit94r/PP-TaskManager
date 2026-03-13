export default function TaskList({ tasks, deleteTask }) {

 return (

  <ul>

   {tasks.map((task)=>(
    <li key={task._id}
     className="flex justify-between border p-2 mb-2"
    >

     {task.title}

     <button
      onClick={()=>deleteTask(task._id)}
      className="text-red-500"
     >
      Delete
     </button>

    </li>
   ))}

  </ul>

 )

}