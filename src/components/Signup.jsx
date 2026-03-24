import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // Declairing string variable
  const[username,setUSername] = useState("")
  const[email,setEmail] = useState("")
  const[phone,setPhone] = useState("")
  const[password,setPassword] = useState("")

  // status messages 
  const[loading,setloading] =useState("")
  const[error,setError] =useState("")
  const[success,setSuccess] =useState("")

  // Function to submit
  const handleSubmit = async(e)=>{
    e.preventDefault()
    
    setloading("Please wait...")
    try {
      // fetching user datails
      const formdata = new FormData();
      formdata.append("username", username)
      formdata.append("email", email)
      formdata.append("phone", phone)
      formdata.append("password", password)

      // adding base url
      const response = await axios.post("https://kenny.alwaysdata.net/api/signup",formdata)

      setSuccess(response.data.success)
      setloading("")
    } catch (error){
      setError(error)

    }
  }


  return (
    <div className='row justify-content-center'>
      <div className='col-md-4 card shadow m-2 p-4 bg-dark'>
        <h1 className='text-light'>Signup</h1>
        {/* Binding variables */}
        {loading} <br />
        {error} <br />
        {success} <br />


        {/* signup form */}
        <form onSubmit={handleSubmit} className='bg-dark text-light <img src="/images" alt="" />'>
          <marquee behavior="right" direction="" className='text-danger'>Create your account!</marquee>
          <input type="text"placeholder='Enter username' className='form-control' onChange={(e)=>setUSername(e.target.value)} /><br />
          <input type="email"placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br />
          <input type="tel"placeholder='Enter phone' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
          <input type="password"placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" value={loading ? "login...":"Signin"} className='btn btn-secondary w-75' disabled={loading}/> <br />

          {/* incase someone has already created account */}
          Already have an account ?<Link to='/signin'> Signin</Link>
        </form>
      </div>
    </div>
  )
}

export default Signup
