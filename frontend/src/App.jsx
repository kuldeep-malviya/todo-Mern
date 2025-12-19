import React from 'react'
import Addtodo from './component/Addtodo'
import TodoList from './component/TodoList'
import TodoConntextProvider from './store/TodoStore'

const App = () => {
  return (
    <div className='border border-2 rounded-4 w-50 mx-auto  border-primary my-5 p-3 '>
      <h1 className='text-center'>Todo-mern</h1>

    <TodoConntextProvider>
        <Addtodo />
        <TodoList />
    </TodoConntextProvider>
      
    </div>
  )
}

export default App