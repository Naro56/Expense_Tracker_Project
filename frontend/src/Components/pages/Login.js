import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [user, setUser] = useState({
    email: '',
    password: '',
  })
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    axios
      .post('http://localhost:5000/signin', user)
      .then((result) => {
        if (result.data.status) {
          localStorage.setItem('token', result.data.token)
          navigate('/')
        } else {
          console.error('Login failed:', result.data.error)
        }
      })
      .catch((err) => console.log(err))
  }

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div className="email">
          <label htmlFor="email">email</label>
          <input
            type="email"
            name="email"
            id="email"
            required
            onChange={(e) => {
              setUser({ ...user, email: e.target.value })
            }}
          />
        </div>
        <div className="password">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            required
            onChange={(e) => {
              setUser({ ...user, password: e.target.value })
            }}
          />
        </div>
        <div className="btn">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Login
