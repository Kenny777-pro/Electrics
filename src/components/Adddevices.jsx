import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Adddevices = () => {
  // declairing state variables
  const[device_name,setDeviceName]=useState("")
  const[device_description,setDeviceDescription]=useState("")
  const[device_cost,setDeviceCost]=useState("")
  const[device_photo,setDevicePhoto]=useState("")
  // status messages
  const[loading,setLoading] = useState("")
  const[error,setError] = useState("")
  const[success,setSuccess] = useState("")

  //  function to add device to database
  const handleSubmit = async(e)=>{
    e.preventDefault()
    setLoading("please wait...")
    try{
    // Retrieve device details
    const formData = new FormData();
      formData.append("device_name", device_name)
      formData.append("device_description", device_description)
      formData.append("device_cost", device_cost)
      formData.append("device_photo", device_photo)

      // Adding base url
      const response = await axios.post("https://kennyfungo.alwaysdata.net/api/add_device",formData)
      setSuccess(response.data.success)
      setLoading("")

    

    } catch (error) {
      setError(error.message)

    }
  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4 bg-dark'>
        <h1 className='text-light'>Add devices</h1>
      {/* Binding variables */}
        {loading}
        {error}
        {success}

        <nav>
          <Link to="/ className='btn btn-dark'">Get all devices</Link>
        </nav>
        <form action="" onSubmit={handleSubmit}>
          <input 
          type="text" 
          placeholder='Enter device name'
          className='form-control'
          onChange={(e) =>setDeviceName(e.target.value)}
          required
           /> <br />
          <textarea
           placeholder='Enter device description'
           className="form-control"
          onChange={(e) =>setDeviceDescription(e.target.value)}
          required

            ></textarea> <br />
          <input
           type="number"
            placeholder='device cost'
            className='form-control'
            onChange={(e) =>setDeviceCost(e.target.value)}
            required

             /> <br />

             <input type="file"
             className='form-control'
             onChange={(e) =>setDevicePhoto(e.target.files[0])}
             required
             /> <br />
          <input
           type="submit" 
           placeholder='btn btn-primary'
            /> <br />

        </form>


      </div>
    </div>
  )
}

export default Adddevices