import React, { use, useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Getdevices = () => {

  // Declairing state variables
   const[devices, setdevices] = useState([]);
   const[loading, setLoading] = useState("");
   const[error, setError] =useState("")

  //  image url
   const img_url = "https://kennyfungo.alwaysdata.net/static/images/"

  // navigation
  const navigate = useNavigate()


  //  Function to get devices from database
  const getdevices = async()=>{
    setLoading("please wait we are retrieving the proucts...")
    try {
      const response= await axios.get("https://kennyfungo.alwaysdata.net/api/get_device_details")
      console.log(response.data)
      setdevices(response.data)
      setLoading("")

    } catch (error) {
      setError(error.message)

    }
  }


  //  Pre alllocate resources using useEffect
  useEffect(()=>{
   getdevices()
  },[]);

  return (
    <div className='row'>
      <h3>Available devices</h3>

      {loading}
      {error}
      


      {/* device card design */}
      {devices.map((device)=>(
        
        <div className='col-md-3 justify content-center mb-4'>
      
      <div className='card shadow card-margin'>
          {/* device image */}
          <img className='device_img' src={img_url+device.device_photo} alt="device.device_photo" />
        <div className='card-body'>
          <h5 className='mt-2'>{device.device_name}</h5>
          <p className='text-dark'>{device.device_descripton}</p>
          <p className='text-warning'>${device.device_cost}</p>
          <button 
          className='btn btn-dark nt-2 w-100 ' onClick={()=>navigate("/makepayment",{state:{device}})} 
            >Purchase now</button>
          
          
          {/* device details */}
        </div>
        </div>
      </div>
        ))}
      
    </div>
  )
}

export default Getdevices