import React, { useContext } from 'react'
import ComponentD from './ComponentD'
import { UserContext } from './ComponentA'


const ComponentC = () => {
    const user1=useContext(UserContext)
  return (
     <div className='box'>
        <h1>ComponentC</h1>
        <h2>Hello Again {user1}</h2>
        <ComponentD/>
    </div>
  )
}

export default ComponentC