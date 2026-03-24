import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  // Declaring state variables
  const[email,setEmail] =useState("")
  const[password,setPassword] =useState("")

  // status messages
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")

  // navigation
  const navigate = useNavigate();

  // function signin
  const handleSignin = async(e)=>{
    e.preventDefault()
    setLoading("please wait...")

    try {
      // Fetching user details for signin
      const formData =new FormData();
      formData.append("email",email)
      formData.append("password",password)

      // Adding base url
      const response = await axios.post("https://kennyfungo.alwaysdata.net/api/signin",formData)
      
    if (response.data.user){
      setSuccess(response.data.message)
      // saving user in localstorage
      localStorage.setItem("user",JSON.stringify(response.data.user))

      navigate("/")
      setLoading("")

    }else{
      setError(error.message)
    }

    }catch (error) {
      setError(error.message)

    }
  }

  return (
    <div className='row justify-content-center'>
      <div className= 'col-md-4 card shadow m-2 p-4 bg-dark'>
        <h1 className='text-light'>Signin</h1>

        {/* Binding state variables */}
        {email} <br />
        {password} <br />
        {success} <br />
        {error} <br />
        {loading} <br />

    <form onSubmit={handleSignin}>
          <input type="email" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)} /> <br />
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)} /> <br />
          <input type="submit" value={loading ? "login...":"Signin"} className='btn btn-primary w-50' disabled={loading}/>  <br /> <br />

          {/* incase you dont haave an account signup */}
          <Link to='/signup'> Signin</Link>
         </form>  
        </div>
        </div>
   
  )
}

export default Signin