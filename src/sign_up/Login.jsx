import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { verifyAccessToken, verifyRefreshToken, generateAccessToken } from "../../jwt/auth"


function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const dashboard = useNavigate()
    const handleLogin = (e) => {
        e.preventDefault()
        // Simulate user credentials check (in real app, verify via backend)
        if (!email || !password) {
            alert("Please enter email and password")
            return
        }

        // Get tokens from localStorage
        let accessToken = localStorage.getItem("accessToken")
        let refreshToken = localStorage.getItem("refreshToken")

        const now = Math.floor(Date.now() / 1000)

        if (accessToken) {
            // Verify access token
            const accessPayload = verifyAccessToken(accessToken)

            if (accessPayload && accessPayload.exp > now) {
                // Access token valid, proceed to dashboard
                alert("Access token valid. Logging you in!")
                dashboard("/dash")
                return
            }
        }

        // Access token missing or expired, try refresh token
        if (refreshToken) {
            const refreshPayload = verifyRefreshToken(refreshToken)
            if (refreshPayload && refreshPayload.exp > now) {
                // Refresh token valid, generate new access token
                const user = { email: refreshPayload.email, name: refreshPayload.name }
                accessToken = generateAccessToken(user)

                // Save new access token
                localStorage.setItem("accessToken", accessToken)

                alert("Access token refreshed! Logging you in.")
                navigate("/dash")
                return
            }
        }

        // No valid tokens or expired tokens
        alert("Login failed: Invalid credentials or tokens expired. Please sign up again.")
    }


return (
    <div className='login-container'>
        <h1>Hi, LogIn</h1>
        <form className='login-form' onSubmit={handleLogin}>
            <label>Email</label>
            <input placeholder='enter email' type='email'
                onChange={(e) => setEmail(e.target.value)} />
            <label>Password</label>
            <input placeholder='enter password' type='password'
                onChange={(e) => setPassword(e.target.value)} />
            <button type='submit'>Login</button>
        </form>
    </div>
)
}

export default Login
