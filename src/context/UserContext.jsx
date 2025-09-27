import { createContext, useState } from "react"
// create context
export const UserContext = createContext()

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState([])
    const addUser = (users) => {
        setUsers((prev) => [...prev, users])
    }

    const deleteUser = (index) => {
        setUsers((u) => u.filter((_, i) => i != index))
    }

    return(
        <UserContext.Provider value={{users, addUser, deleteUser}}>
            {children}
        </UserContext.Provider>
    )
}