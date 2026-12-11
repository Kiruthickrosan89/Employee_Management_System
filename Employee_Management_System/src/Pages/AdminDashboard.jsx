import React from 'react'
import {Outlet} from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <>
        <div className=' bg-gray-50'>

        <h1 className='font-extrabold text-3xl p-8 ml-5'>Hello, <span className='text-blue-600'>Admin</span></h1>


              <div className='min-h-screen flex  justify-center items-center '>


                    <div className='grid grid-cols-2 gap-10 '> 

                          <div className='h-40 w-60 flex justify-center items-center bg-white shadow rounded-lg hover:text-blue-600 text-xl font-bold'>
                              <a href="http://localhost:5173/Admin/create" className=''>Create Employees</a>
                          </div>


                          <div className='h-40 w-60 flex justify-center items-center bg-white shadow rounded-lg hover:text-blue-600 text-xl font-bold'>
                              <a href="http://localhost:5173/Admin/get">Get Employees</a>
                          </div>

                          <div className='h-40 w-60 flex justify-center items-center bg-white shadow rounded-lg hover:text-blue-600 text-xl font-bold' >
                              <a href="http://localhost:5173/Admin/edit" >Edit Employees</a>
                          </div>

                          <div className='h-40 w-60 flex justify-center items-center bg-white shadow rounded-lg hover:text-blue-600 text-xl font-bold'>
                              <a href="http://localhost:5173/Admin/delete">Delete Employees</a>
                          </div>

                    </div>
              </div>
          
        </div>
        <Outlet/>
    </>
  )
}

export default AdminDashboard
