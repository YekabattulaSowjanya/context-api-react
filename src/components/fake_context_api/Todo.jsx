import { useContext } from "react"
import { TodoContext } from "../../context/TodoContext"

const Todo = () => {

    const { todos, loading, error } = useContext(TodoContext)
    
    if (loading) return <p>Loading......</p>
    if (error) return <p>{error}</p>

    return (
        <div>
            <ul>{todos.map((t) => <li style={{ listStyle: "none" }} key={t.id}>
                {t.id}. {t.title}
            </li>)
            }</ul>
        </div>
    )
}

export default Todo