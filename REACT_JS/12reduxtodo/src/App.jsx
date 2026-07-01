import React,{ useState } from 'react'
import './App.css'
import Todoform from '../public/Todoform'
import { Todoslice } from '../public/Todoslice'
import Displayingtodos from '../public/displayingtodos'
import { Provider } from 'react-redux'
import { Todostore} from '../public/Todostore'
function App() {
  

  return (
    <>
    <Provider store={Todostore}>
      <Todoform />
      <Displayingtodos />
    </Provider>
      
    </>
  )
}

export default App
