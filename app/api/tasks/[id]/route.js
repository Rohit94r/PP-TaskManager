import { tasks } from '../data.js'

export async function DELETE(request, { params }){
 const { id } = await params
 const index = tasks.findIndex(t=>t._id===id)
 if(index > -1) tasks.splice(index, 1)
 return Response.json({message:"deleted"})
}
