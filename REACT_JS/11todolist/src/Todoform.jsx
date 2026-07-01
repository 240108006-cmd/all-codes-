import React, { useContext, useState } from 'react'
import TodoContextProvider from './assets/contextprovider'

function Todoform() {
    let{addtodo} =useContext(TodoContextProvider)
    let[todo,settodo]=useState("")
    let Adder=()=>{
        addtodo({id : Date.now(),
            todo:todo,
            completed:false
        });
        settodo("")
    }
    
  return (
    <>
    <h1
        style={{
          color: "white",
          marginLeft: "100px",
        }}
      >
        Manage Your Todos
      </h1>

      <input
        type="text"
        placeholder="Write Todo..."
        value={todo}
        onChange={(e) => settodo(e.target.value)}
        className="todoadder"
      />

      <div className="addbutt" onClick={Adder}>
        Add
      </div>
      </>
  )
}

export default Todoform