import React, { useContext } from 'react'
import { UserContext } from '../../context/UserContext'

function UserList() {
    const { users, deleteUser } = useContext(UserContext)
    return (

        <ul>
            {users.map((a, index) =>
                <li key={index}>{a.name} ({a.email}) {' '}
                    ({<button onClick={() => deleteUser(index)}> Delete </button>})</li>

            )}
        </ul>
    )
}

export default UserList
