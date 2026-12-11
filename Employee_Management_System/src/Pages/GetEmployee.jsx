
import React, { useEffect, useState } from 'react'
import { API } from '../utils/axiosClient'

const GetEmployee = () => {

    const [details, setDetails] = useState([])

    const [category, setCategory] = useState("id")

    const [value, setValue] = useState("")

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


    const searchEmployee = async (e) => {

        e.preventDefault()

        try {

            const response = await API.get(
                `/Admin/search?category=${category}&value=${encodeURIComponent(value)}`,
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
            setDetails([])
        }
    }


    useEffect(() => {
        getData()
    }, [])


    const resetSearch = () => {
        setValue("")
        getData()
    }


    return (
        <>

            <div>

                <div className='flex justify-center  m-20 '>

                    <form onSubmit={searchEmployee} className='flex gap-5'>

                        <label htmlFor="category" className='flex items-center'>
                            Choose a category:
                        </label>

                        <select
                            className='border-2 rounded-lg'
                            name="category"
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            
                        >

                            <option value="id">ID</option>
                            <option value="name">Name</option>
                            <option value="dept">Department</option>
                            <option value="contactNo">Contact No</option>
                            <option value="salary">Salary</option>

                        </select>

                        <input
                            className="border-2 rounded-lg"
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder="Enter search value"
                        />

                        <button type="submit" className='bg-blue-600 p-4 rounded-lg text-white'>
                            Search
                        </button>

                        <button type="button" className='bg-red-600 p-4 rounded-lg text-white' onClick={resetSearch}>
                            Reset
                        </button>

                    </form>

                </div>


                <div className='relative flex flex-col w-full h-full overflow-scroll text-gray-700 bg-white shadow-md rounded-xl p-20'>

                    <table className='w-full text-left table-auto min-w-max '>

                        <thead className='p-4 border-b border-blue-gray-100 bg-blue-gray-50'>

                            <tr className='font-bold' >                               
                                <th><p class="block font-sans font-bold text-lg antialiased  leading-none pl-5">Employee Id</p></th>
                                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Employee Name</p></th>
                                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Contact No</p></th>
                                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Department</p></th>
                                <th><p class="block font-sans font-bold text-lg antialiased  leading-none">Salary</p></th>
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

            </div>

        </>
    )
}

export default GetEmployee
