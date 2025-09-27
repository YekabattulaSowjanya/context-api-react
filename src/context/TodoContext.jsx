import React, { Children, createContext, useEffect, useState } from 'react'
import axios from "axios"

//creating context
export const TodoContext = createContext()

const TodoProvider = ({ children }) => {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                let response = await axios.get("https://jsonplaceholder.typicode.com/todos")
                setTodos(response.data)
                setLoading(false)
            } catch (e) {
                setError("not valid url", e)
                setLoading(false)
            }
        }
        fetchTodos()
    }, [])
    
    return (
        <div>
            <TodoContext.Provider value={{ todos, loading, error }}>
                {children}
            </TodoContext.Provider>
        </div>
    )
}

export default TodoProvider
