import { tasks } from './data.js'

export async function GET(){
 return Response.json(tasks)
}

export async function POST(request){
 const body = await request.json()
 const task = {
  _id: Date.now().toString(),
  title: body.title
 }
 tasks.push(task)
 return Response.json(task)
}
