import React from 'react'

const Loginpg = () => {
  return (
    <>
    <h1>form task</h1>
    <form>
        <label htmlFor='name'>Name:</label>
        <input type="text" id="name" name='name'/>
        <br/>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name='email'/>
        <br/>
         <label htmlFor="password">password:</label>
        <input type="password" id="password" name='password'/>
        <br/>
         <label htmlFor="confirm password">confirm password:</label>
        <input type="email" id="confirm password" name='conform password'/>
        <br/>
         
        <button type="Submit">Submit</button>
        <button type="Reset">Reset</button>

        </form>

    </>
  )
}

export default Loginpg