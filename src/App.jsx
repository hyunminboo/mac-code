import React ,{useState, useEffect} from 'react'
import './App.css'
import Counter from './components/Counter'
import TodoList from './components/TodoList'


const App = () => {
  return (
    <div>
      <Counter/>
      <TodoList/>
     
    </div>
  )
}

export default App