import { createSlice,nanoid} from "@reduxjs/toolkit";

let initialState ={
    todos:[
        {
            id : "aksh12345",
            text :"AKSH"
        }
    ]
}

export let Todoslice = createSlice({
    name: "todo",
    initialState,
    reducers : {
        addtodo :(state,action)=>{ /*destructuring , push*/
            let todo ={
                id: nanoid(),
                text: action.payload
            }
            if(todo.text){
                state.todos.push(todo) 
            }
                     
        },
        deletetodo :(state,action)=>{ /*filter*/
            state.todos= state.todos.filter((todo)=> todo.id != action.payload)
        },
        updatetodo :(state,action)=>{ {/*map ke baad destrtucture karo */}
            state.todos=state.todos.map((todo)=> todo.id === action.payload ? {...todo,text: action.payload} : todo )
        },
        // updatetodo : (state,action)=> { {/*map ke baad push  karo */}
        //     let updatedtodo={
        //         id: nanoid(),
        //         text :action.payload
        //     }
        //     state.todos=state.todos.map((todo)=>todo.id == action.payload ? updatedtodo : todo  )
        }
    }
)

export let{addtodo,deletetodo,updatetodo}=Todoslice.actions
export default Todoslice.reducer