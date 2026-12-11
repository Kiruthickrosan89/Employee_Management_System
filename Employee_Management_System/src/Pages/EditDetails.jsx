import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { API } from '../utils/axiosClient'
import { useParams } from 'react-router-dom'

const EditDetails = () => {

    const [details, setDetails] = useState(null)
    const { id } = useParams()
    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    const [name, setName] = useState("")
    const [contactNo, setContactNo] = useState("")
    const [dept, setDept] = useState("")
    const [salary, setSalary] = useState("")

    const getData = async () => {
        try {
            const response = await API.get(
                `/Admin/view/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const employee = response.data
            setDetails(employee)
            setName(employee.name || "")
            setContactNo(employee.contactNo || "")
            setDept(employee.dept || "")
            setSalary(employee.salary || "")

            console.log(response.data[0])
        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        getData()
    }, [id])

    const submitHandler = async (e) => {
        e.preventDefault()

        try {
            const response = await API.put(
                `/Admin/edit/${id}`,
                {
                    id: Number(id),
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
            alert("Employee Updated Successfully!")
            navigate("/Admin/edit")

        } catch (e) {
            console.log(e.response?.data || e.message)
        }
    }


    return (
        <>
            <form onSubmit={submitHandler} className='flex flex-col min-h-screen justify-center items-center bg-gray-50'>

                <div className='shadow-lg bg-white gap-10 space-y-8 p-15 rounded-xl'>

                    <div className='flex flex-col gap-5'>
                        <label htmlFor="name" className='font-bold'>Name</label>
                        <input
                            className="border-2 rounded-lg h-10"
                            type="text"
                            id='name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-5'>
                        <label htmlFor="contactNo" className='font-bold'>Contact No</label>
                        <input
                            className="border-2 rounded-lg h-10"
                            type="text"
                            id='contactNo'
                            value={contactNo}
                            onChange={(e) => setContactNo(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-5'>
                        <label htmlFor="dept" className='font-bold'>Department</label>
                        <input
                            className="border-2 rounded-lg h-10"
                            type="text"
                            id='dept'
                            value={dept}
                            onChange={(e) => setDept(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-5'>
                        <label htmlFor="salary" className='font-bold'>Salary</label>
                        <input
                            className="border-2 rounded-lg h-10"
                            type="number"
                            id='salary'
                            value={salary}
                            onChange={(e) => setSalary(e.target.value)}
                        />
                    </div>

                    <div className='flex justify-center items-center'>
                        <button type='submit' className='bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg'>
                            Edit
                        </button>
                    </div>

                </div>

            </form>
        </>
    )
}

export default EditDetails
