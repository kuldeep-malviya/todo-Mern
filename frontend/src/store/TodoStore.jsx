import { Children, createContext, useContext, useEffect, useReducer } from "react";
import axios from "axios";
export const TodoConntext = createContext({})

const TodoConntextProvider = ({children}) =>{
const reducer = (state,action)=>{
    switch (action.type) {
        case "set-todo":
            return action.payload;
            break;
             case "add-todo":
            return [...state,action.payload];
            break;
             case "delete-todo":
            return state.filter(item => item._id != action.id);
            break;
    
        default:
            break;
    }
}

const [todos, dispatch] = useReducer(reducer,[])

useEffect(()=>{
    const fetchdata = async ()=>{
    const res = await axios.get("http://localhost:4000")
    dispatch({type:"set-todo", payload:res.data})
}
fetchdata()
},[])



    return <TodoConntext.Provider value={
        {
            todos,
            dispatch
        }
    }>
        {children}
    </TodoConntext.Provider>
}

export default TodoConntextProvider 