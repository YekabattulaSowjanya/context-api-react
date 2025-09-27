import { useState } from "react"
import "../App.css"
import { useNavigate } from "react-router-dom"
import { generateAccessToken, generateRefreshToken } from "../../jwt/auth"

const SignUp = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState({})
    const login = useNavigate()

    const validation = () => {
        let newError = {}
        if (!name.trim()) {
            newError.name = "name is required"
        }

        if (!email.trim()) {
            newError.email = "mail required"
        }
        if (!password) {
            newError.password = "password required"
        }
        setError(newError)
        // return true if no errors
        return Object.keys(newError).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validation()) {

             const user = { name, email }

            // Simulate token generation
            const accessToken = generateAccessToken(user)
            const refreshToken = generateRefreshToken(user)

            // Store tokens
            localStorage.setItem("accessToken", accessToken)
            localStorage.setItem("refreshToken", refreshToken)

            // clear form 
            setName("")
            setEmail("")
            setPassword("")
            setError({})
            alert("form successfully submitted")
            login("/login")
        }
    }

    return (
        <div className="login-container">
            <h1>Registration Form</h1>

            <form className="login-form" onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="name" placeholder="name" value={name}
                    onChange={(e) => setName(e.target.value)} />
                {error.name && <span style={{ color: "red" }}>{error.name}</span>}

                <label>Email</label>
                <input type="email" placeholder="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} />
                {error.email && <span style={{color:"red"}}>{error.email}</span>}

                <label>Password</label>
                <input type="password" placeholder="password" value={password}
                    onChange={(e) => setPassword(e.target.value)} />
                {error.password && <span style={{color: "red"}}>{error.password}</span>}

                <button type="submit">Register</button>
            </form>
        </div>
    )
}
export default SignUp

