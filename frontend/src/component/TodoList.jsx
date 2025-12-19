import React, { useContext } from 'react'
import { TodoConntext } from '../store/TodoStore.jsx'
import axios from 'axios'

const TodoList = () => {
    const {dispatch} = useContext(TodoConntext)
    const {todos} = useContext(TodoConntext)

    const deleteHandler = async (id) => {
      await axios.post("http://localhost:4000/delete/",{id})
      dispatch({type:"delete-todo",id})
    }
  return (
    todos.map((todo,index) => (
  
        <div key={todo._id} className='d-flex align-items-center  mx-1 justify-content-between gap-3 my-3'>
            <h4>{todo.title}</h4>
            <h4>{todo.date}</h4>
            <button onClick={()=> deleteHandler(todo._id)} className="btn w-4 btn-danger">
                x
            </button>
           
        </div>
    ))
  )
}

export default TodoList