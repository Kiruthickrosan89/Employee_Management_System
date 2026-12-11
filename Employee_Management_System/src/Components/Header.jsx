import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Header = () => {

  const navigate = useNavigate()

  function logout(){
    localStorage.removeItem('token')
    navigate("/login")
  }

  // const [value, setValue] = useState()

  // if(localStorage.getItem('token') != null){
  //   setValue(true)
  // }else{
  //   setValue(false)
  // }

  return (
    <>
      <header className="bg-amber-100 h-20 rounded-xl m-4 px-6 shadow-md">

        <div className="grid grid-cols-2 h-full">

          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              Employee <span className="text-blue-600">Management</span>
            </h1>
          </div>

          <div className="flex justify-end items-center">
            <button onClick={logout} 
              className="bg-blue-600 hover:bg-blue-700 text-white
              font-semibold px-6 py-3 rounded-lg"
            >
              Logout
            </button>
          </div>

        </div>

      </header>
    </>
  )
}

export default Header