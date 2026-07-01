import React, { useContext, useEffect } from 'react'
import Todocontext from './assets/createcontext'
import Todoform from './Todoform'
import Todoitem from './Todoitem'
function App(){

  let{todos,settodos,addtodo,edittodo,deletetodo} = useContext(Todocontext)
  

  // json parse string ko object bana deta hai 
  useEffect(()=>{
    let todos = JSON.parse(localStorage.getItem("todos")) /*fetching the todos from storage and on refrehing we also have to ensure that nothing should be disappeared*/
    if (todos && todos.length){ // to ensure that it would saved and display on screen we would settodos
      settodos(todos)
    } 
  },[])
  
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])
  


  return (
    <>
     <Todoform />
     {todos.map((todo)=> 
     <div>
        <Todoitem todo={todo} />
     </div>)}
     
    </>
  )

}
export default App