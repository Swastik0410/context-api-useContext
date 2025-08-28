import React from 'react'
import ComponentB from './ComponentB'
import { useState ,createContext} from 'react'
export const UserContext=createContext()

const ComponentA = () => {
    const [user, setUser] = useState("Swastik")
  return (
    <div className='box'>
        <h1>ComponentA</h1>
        <h2>Hello {user}</h2>
        <UserContext value={user}>
            <ComponentB/>
        </UserContext>
        
    </div>
  )
}

export default ComponentA
