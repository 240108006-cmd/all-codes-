import { useState } from "react";
import Todocontext from "./createcontext";


function TodoContextProvider({children}){ {/* use curly brackets outside children*/ }
    let [todos,settodos]=useState([])
    function addtodo(todo){
        settodos((prev) =>
        [...prev,{id :Date.now(),...todo}])   
    }
    
    function edittodo(todo,id){
        settodos((prev)=> prev.map((prevtodo)=> (prevtodo.id == id)? todo : prevtodo  ))
    }
    
    function deletetodo(id){
        settodos((prev)=> prev.filter((prevtodo)=> (prevtodo.id != id)))
    }
    return(
    <Todocontext.Provider value={{todos,settodos,addtodo,deletetodo,edittodo}}> {/*beware apply 2 curly brackets*/}
        {children}
    </Todocontext.Provider>)
}
export default TodoContextProvider
