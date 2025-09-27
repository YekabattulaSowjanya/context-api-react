// // src/jwt/auth.js
// import jwt from 'jwt-simple'

// const ACCESS_TOKEN_SECRET = "my-secret-1234"
// const REFRESH_TOKEN_SECRET = "your-refresh-secret-key"

// const getExpiry = (secondsFromNow) => Math.floor(Date.now() / 1000) + secondsFromNow

// export const generateAccessToken = (user) => {
//     const payload = {
//         ...user,
//         exp: getExpiry(30), // 30 seconds
//     }
//     return jwt.encode(payload, ACCESS_TOKEN_SECRET)
// }

// export const generateRefreshToken = (user) => {
//     const payload = {
//         ...user,
//         exp: getExpiry(3600), // 1 hour
//     }
//     return jwt.encode(payload, REFRESH_TOKEN_SECRET)
// }

// export const verifyAccessToken = (token) => {
//     try {
//         const decoded = jwt.decode(token, ACCESS_TOKEN_SECRET)
//         if (decoded.exp < Math.floor(Date.now() / 1000)) {
//             return null // expired
//         }
//         return decoded
//     } catch (err) {
//         return null
//     }
// }

// export const verifyRefreshToken = (token) => {
//     try {
//         const decoded = jwt.decode(token, REFRESH_TOKEN_SECRET)
//         if (decoded.exp < Math.floor(Date.now() / 1000)) {
//             return null // expired
//         }
//         return decoded
//     } catch (err) {
//         return null
//     }
// }
// WARNING: For learning/demo only — not secure for real auth

function base64Encode(obj) {
    return btoa(JSON.stringify(obj))
}

function createFakeJWT(payload, secret = "default-secret") {
    const header = {
        alg: "HS256",
        typ: "JWT"
    }

    // Simulate JWT: header.payload.signature
    const encodedHeader = base64Encode(header)
    const encodedPayload = base64Encode(payload)
    const fakeSignature = btoa(secret) // totally fake signature

    console.log(`jwt decoder::: ${encodedHeader}.${encodedPayload}.${fakeSignature}`)
    console.log(`header::  ${encodedHeader}`)
    console.log(`payload::  ${encodedPayload}`)
    console.log(`sign::  ${fakeSignature}`)

    return `${encodedHeader}.${encodedPayload}.${fakeSignature}`
}

function getExpiry(secondsFromNow) {
    return Math.floor(Date.now() / 1000) + secondsFromNow
}

export const generateAccessToken = (user) => {
    const payload = {
        ...user,
        exp: getExpiry(30) // 30s
    }
    return createFakeJWT(payload, "access-secret")
}

export const generateRefreshToken = (user) => {
    const payload = {
        ...user,
        exp: getExpiry(3600) // 1h
    }
    return createFakeJWT(payload, "refresh-secret")
}

export const verifyFakeJWT = (token, secret) => {
    try {
        const [headerB64, payloadB64, signatureB64] = token.split('.')
        const payload = JSON.parse(atob(payloadB64))
        const exp = payload.exp
        const now = Math.floor(Date.now() / 1000)

        if (exp < now) {
            return null // expired
        }

        const expectedSignature = btoa(secret)
        if (signatureB64 !== expectedSignature) {
            return null // invalid signature
        }

        return payload
    } catch (err) {
        return null
    }
}

export const verifyAccessToken = (token) => verifyFakeJWT(token, "access-secret")
export const verifyRefreshToken = (token) => verifyFakeJWT(token, "refresh-secret")
