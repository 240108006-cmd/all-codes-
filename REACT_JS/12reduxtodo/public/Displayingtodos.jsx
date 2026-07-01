import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletetodo } from './Todoslice'
import "./Displayingtodos.css"
function Displayingtodos() {
    let todos = useSelector((state)=>state.todos)
    let dispatch = useDispatch()
    return (
        <>
        
        <ul>
            {todos.map((todo)=>(
                <li>
                    <div key={todo.id} className='eachentry'>
                        <p>{todo.text}</p> 
                        <button onClick={function(){
                            dispatch(deletetodo(todo.id))
                        }} className='crossbutton'>
                            X
                        </button>
                    </div>
                </li>
            ))}
        </ul>
        </> 
    )
}
export default Displayingtodos