import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { API } from '../utils/axiosClient'

const DeleteEmployee = () => {

    const [details, setDetails] = useState([])
    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    const getData = async () => {
        try {
            const response = await API.get(
                "/Admin/view",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setDetails(response.data)
            console.log(response.data)

        } catch (e) {
            console.log(e)
        }
    }

    const deleteHandler = async (id) => {
        try {
            const response = await API.delete(
                `/Admin/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            console.log(response.data)
            alert("Employee Deleted Successfully!")
            getData()

        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <>
<div className='min-h-screen flex items-center justify-center'>

        <table className='w-full text-left table-auto min-w-max '>

        <thead className='p-4 border-b border-blue-gray-100 bg-blue-gray-50'>

            <tr className='font-bold' >                               
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none pl-5">Employee Id</p></th>
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Employee Name</p></th>
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Contact No</p></th>
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Department</p></th>
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Salary</p></th>
                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Action</p></th>

            </tr>

        </thead>


        <tbody >

        {details.length > 0 ? (

            details.map((Employee) => (

                <tr key={Employee.id} >


        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm pl-10 antialiased font-normal leading-normal text-blue-gray-900">{Employee.id}</p></td>
        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">{Employee.name}</p></td>
        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">{Employee.contactNo}</p></td>
        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">{Employee.dept}</p></td>
        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900">{Employee.salary}</p></td>
        <td class="p-4 border-b border-blue-gray-50">
        <p class="block font-sans text-sm antialiased font-normal leading-normal text-blue-gray-900"><button className='bg-red-600 p-5 text-white rounded-lg' onClick={() => editHandler(Employee.id)}>Delete</button>
        </p></td>


                </tr>

            ))

        ) : (

            <tr>
                <td colSpan="5">
                    No employees found
                </td>
            </tr>

        )}

        </tbody>

        </table>
                </div>
        </>
    )
}

export default DeleteEmployee
