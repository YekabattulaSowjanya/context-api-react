import { Route, Routes } from 'react-router-dom'
import SignUp from './sign_up/SignUp'
import Login from './sign_up/Login'
import Dahboard from './sign_up/Dahboard'
import TodoProvider from './context/TodoContext'
import Todo from './components/fake_context_api/Todo'

function App() {

  return (
    // <UserProvider>
    //   <h1>User Form</h1>
    //   <UserForm />
    //   <UserList/>
    // </UserProvider>
    // <Routes>
    //   <Route path="/" element={<SignUp/>}/>
    //   <Route path='/login' element={<Login/>}/>
    //   <Route path='/dash' element={<Dahboard/>}/>
    // </Routes>
    <TodoProvider>
      <Todo />
    </TodoProvider>
  )
}

export default App
