import React, { useState } from 'react'
import { API } from '../utils/axiosClient'

const AddEmployee = () => {

    const [name, setName] = useState("")
    const [contactNo, setContactNo] = useState("")
    const [dept, setDept] = useState("")
    const [salary, setSalary] = useState("")

    const submitHandler = async (e) => {
        e.preventDefault()
    
        const token = localStorage.getItem("token")
    
        try {
            const response = await API.post(
                "/Admin/create",
                {
                    name: name,
                    contactNo: contactNo,
                    dept: dept,
                    salary: salary
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
    
            console.log(response.data)
            alert("Employee Added Successfully!")
    
        } catch (e) {
            console.log(e.response?.data || e.message)
        }
    }


  return (
    <>

    <form onSubmit={submitHandler} className='flex flex-col min-h-screen justify-center items-center  bg-gray-50'>

        <div className='shadow-lg bg-white gap-10 space-y-8 p-15 rounded-xl'>

                <div className='flex flex-col gap-5'>
                            <label htmlFor="name"className='font-bold'>Name</label>
                            <input className="border-2 rounded-lg h-10" type="text" id='name' onChange={(e) => setName(e.target.value)}/>
                </div>

                <div className='flex flex-col gap-5'>
                            <label htmlFor="contactNo"className='font-bold'>Contact No</label>
                            <input className="border-2 rounded-lg h-10" type="text" id='contactNo' onChange={(e) => setContactNo(e.target.value)}/>
                </div>

                <div className='flex flex-col gap-5'>
                            <label htmlFor="dept"className='font-bold'>Department</label>
                            <input className="border-2 rounded-lg h-10" type="text" id='dept' onChange={(e) => setDept(e.target.value)}/>
                </div>

                <div className='flex flex-col gap-5'>
                            <label htmlFor="salary"className='font-bold'>Salary</label>
                            <input className="border-2 rounded-lg h-10" type="number" id='salary' onChange={(e) => setSalary(e.target.value)}/>
                </div>

                <div className='flex justify-center items-center'>
                        <button type='Submit' className='bg-blue-600 hover:bg-blue-700 text-white
                    font-semibold px-6 py-3 rounded-lg '> Submit</button>
                </div>

        </div>

       


    </form>
      
    </>
  )
}

export default AddEmployee
