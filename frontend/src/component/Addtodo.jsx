import React, { useContext, useRef, useState } from 'react'
import axios from "axios"
import { TodoConntext } from '../store/TodoStore'
const Addtodo = () => {

  const titleRef = useRef(null)
  const dateRef = useRef(null)

  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const { dispatch } = useContext(TodoConntext)
  const addHandler = async () => {
    const res = await axios.post("http://localhost:4000/add/", { title, date })
    dispatch({
      type: "add-todo",
      payload: res.data
    })

    setTitle(""),
    setDate("")
  }
  return (
    <div className='d-flex justify-content-between my-4 gap-3'>

      <input placeholder='enter todo..' onChange={() => setTitle(titleRef.current.value)} type="text" ref={titleRef} className="form-control bg-info " />
      <input type="date" onChange={() => setDate(dateRef.current.value)} ref={dateRef} className="form-control bg-info" />
      <button onClick={() => addHandler()} className="btn btn-success">Add</button>
    </div>
  )
}

export default Addtodo