import React from "react"
import { useContext } from "react";
import Todocontext from "./assets/createcontext";
function Todoitem({todo}) {
  let[todomsg,settodomsg]=useState(todo.msg)
  let[checked,setchecked]=useState(false)
  let[iseditable,setiseditable]=useState(true)
  const { deletetodo, edittodo } = useContext(Todocontext);
  function Deleter(){
    deletetodo(todo.id)
  }
  return (
    <div> 

        <input type='checkbox' onChange={function(){
            setchecked((prev)=> !prev)
        } } />

        <input type='text' value={todomsg} className={checked ? "linethrough" : "simpletodoo"} onChange={function(e){
            settodomsg(e.target.value)
        }} readOnly =  {checked && iseditable}/>

        <div onClick={function(){
            setiseditable((prev)=>!prev)
        }}>{iseditable&&checked ? <p>✎</p> : <p>📝</p>}</div>

        <div onClick={Deleter}>🗑️</div>

    </div>
  )
}

export default Todoitem