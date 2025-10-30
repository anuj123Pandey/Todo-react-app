import {useState}from 'react'

const Todo = () => {
    const[newTodo,setNewTodo]=useState("")
    const[Todos,setTodos]=useState([])
 
    const handleSubmit=(e)=>{
    
    e.preventDefault();
    if(newTodo){
        setTodos([...Todos,{text:newTodo,completed:false}]);
        setNewTodo("")
    }

    }

    const handleDelete=(index)=>{
const newTodos=[...Todos];

newTodos[index].completed = !newTodos[index].completed;
setTodos(newTodos);

    }

  return (
    <div className='container'>
    <h1>Todo App</h1>  
    <form onSubmit={handleSubmit}>
    <input type="text"placeholder='add new text' value={newTodo} onChange={(e)=>setNewTodo(e.target.value)}/>
    <button type="submit">Add Todo</button>

    </form>
 <ul>                             
  {Todos.map((todo,index)=>(

  <li key={index}>
     <span style={{textDecoration :todo.completed ? 'line-through' : 'none' }}>
     {todo.text}</span>
&nbsp; &nbsp;
  <button onClick={()=>handleDelete(index)}>Delete</button>
  </li>
  ))}
 </ul>

    </div>
  )
}

export default Todo
