import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const MpesaPayment = () => {

  // Declairing state variables
  const {device} =useLocation().state || {};

  const[phone,setPhone] = useState("")

  // status messages
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")



  //  image url
   const img_url = "https://kennyfungo.alwaysdata.net/static/images/"

  // function to make payment
  const handleSubmit =async (e)=>{
    e.preventDefault()
    setLoading("please wait as we transac your transaction...")
    try{
      // Retrieve user and device datails
      const formData = new FormData();
      formData.append("phone", phone)
      formData.append("amount", device.device_cost)

      // Adding base url to amke payment
      const response = await axios.post("https://modcom2026.alwaysdata.net/api/mpesa_payment",formData)
      setSuccess(response.data.message)
      setLoading("")


    }catch (error) {
    setError(error.message)


    }
  }


    return (
    <div className='row justify-content-center mt-2'>
      <h3>LIPA NA MPESA</h3>

      {phone}
      {success}
      {error}

      {/* mpesa payment body */}
      <div  className='col-md-6 card shadow m-2 p-4 mb-2 '>
        <img src={img_url + device.device_photo} alt={device.device_photo} />
        <div col-md>
          <h5>device Name: {device.device_name}</h5>
          <p>device cost: {device.device_cost}</p>


          <form action="" onSubmit={handleSubmit}>
            <input type="tel"
            placeholder='Enter phone number'
            className='form-control'
            onChange={(e)=> setPhone(e.target.value)} />

          <button className='btn btn-danger m-2'>Make Payment</button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default MpesaPayment












