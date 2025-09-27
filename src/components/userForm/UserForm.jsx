import { useContext, useState } from "react"
import { UserContext } from "../../context/UserContext"

const UserForm = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    //access contaxt
    const {addUser} =useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault();
        addUser({name, email, password})
        if (!name || !email) return;
        setEmail("")
        setName("")
        setPassword("")
        console.log('submitted')
    }
    return (
        <form onSubmit={handleSubmit}>
            <h1> User Details</h1>
            <input placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input placeholder="email"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="password"
                value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Submit</button>
        </form>
    )
}
export default UserForm