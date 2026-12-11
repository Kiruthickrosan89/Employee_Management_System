import React, { useState } from 'react'
import { API } from '../utils/axiosClient'
import {jwtDecode} from 'jwt-decode'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const [emailId, setEmailId] = useState("")
    const [password, setPassword] = useState(" ")

    const navigate = useNavigate()


    const submitHandler = async(e) =>{

        e.preventDefault()

        try{
            const response = await API.post("/Auth/login", {email:emailId, password:password })

            
            const token = response.data.token

            console.log("token",token)
            localStorage.setItem("token", token)

            const decoded = jwtDecode(token)

            if(decoded.role == 'ADMIN'){
              navigate('/admin')
            }else if(decoded.role == 'USER'){
              navigate('/user')
            }else{
              alert("No role found!")
            }


        }catch(e){
            console.log(e)
        }
       
    }

  return (
    <>
      <form onSubmit={submitHandler} className='flex flex-col min-h-screen justify-center items-center  bg-gray-50'>

          <div className='shadow-lg bg-white gap-10 space-y-8 p-15 rounded-xl'>
              <div className='flex flex-col gap-5'>
                <label htmlFor="EmailId"className='font-bold'>EmailId</label>
                <input className="border-2 rounded-lg h-10" type="text" id='EmailId' onChange={(e) => setEmailId(e.target.value)}/>
              </div>
                

            <div className='flex flex-col gap-5'>

                <label htmlFor="Password" className='font-bold'>Password</label>
                <input className="border-2 rounded-lg h-10 " type="password" id='password' onChange={(e) => setPassword(e.target.value)}/>

            </div>
                

                <h4>Dont have UserID, <a className="text-blue-600" href="http://localhost:5173/register">Register</a></h4>

                <div className='flex justify-center items-center'>
                <button type='Submit' className='bg-blue-600 hover:bg-blue-700 text-white
              font-semibold px-6 py-3 rounded-lg '> Submit</button>
                </div>
          </div>
      </form>
    </>
  )
}

export default Login
