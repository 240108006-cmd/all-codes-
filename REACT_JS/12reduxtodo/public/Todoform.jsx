import React, { useState } from 'react'
import "./TodoForm.css";
import {useDispatch} from "react-redux"
import { addtodo } from './Todoslice';
function Todoform() {
    let[input,setinput]=useState("")
    let dispatch = useDispatch()
  return (
    <>
    <form className="todo-form" onSubmit={function(e){
        e.preventDefault()
        dispatch(addtodo(input)) //as we have to use a todo for add 
        setinput("")
    }}>
        <input
            type="text"
            placeholder="Enter a Todo..."
            className="todo-input"
            value = {input}
            onChange={function(e){
                setinput(e.target.value)
            }}
        />

        <button type="submit" className="todo-btn">
            Add Todo
        </button>
    </form>
    </>
  )
}

export default Todoform