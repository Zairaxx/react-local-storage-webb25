import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const [name,setName] = useState("");
  const [priority,setPriority] = useState("Can wait");

  const [todos,setTodos] = useState(JSON.parse(localStorage.getItem("todos")) || []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos])

  const addTodo = () => {
    
    let newTodo = {
      name: name,
      priority: priority
    }

    setTodos([...todos, newTodo]);
  }

  return (
    <>
      <h1>Local storage with React - Webb25</h1>
      
      <input type="text" placeholder='Todo-item' 
        onChange={(event) => {setName(event.target.value)}}/>
      <select name="priority" id="priority" value={priority} onChange={(event => setPriority(event.target.value))}>
        <option>Important</option>
        <option>Can wait</option>
      </select>
      <button onClick={() => {addTodo()}}>Add todo</button>
      <ul id="todo-list">
        {todos.map(todo => <li> {todo.name} - Priority: {todo.priority}</li>)}
      </ul>
    </>
  )
}

export default App
