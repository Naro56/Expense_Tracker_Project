import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SignUp = () => {
  const [user,setUser]=useState({
    name:'',
    email:'',
    password:''
  })
  const navigate=useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault() 
    axios.post("http://localhost:5000/",user)
    .then((result)=>{
      if(!result.data.status){
        return alert("Enter the correct email id and password")
      }
      navigate('/signin')
    })
    .catch((err)=>{
      console.log(err)
    })
  }

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div className="name">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            onChange={(e) => {
              setUser({ ...user, name: e.target.value })
            }}
            required
          />
        </div>
        <div className="email">
          <label htmlFor="email">email</label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={(e) => {
              setUser({ ...user, email: e.target.value })
            }}
            required
          />
        </div>
        <div className="password">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            onChange={(e) => {
              setUser({ ...user, password: e.target.value })
            }}
            required
          />
        </div>
        <div className="btn">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}

export default SignUp
