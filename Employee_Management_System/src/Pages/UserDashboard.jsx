import React,{useState, useEffect} from 'react'
import { API } from '../utils/axiosClient'

const UserDashboard = () => {

   const [details, setDetails] = useState([])
  
      const token = localStorage.getItem("token")
  
  
  
      const getData = async() =>{
  
           try {
                  const response = await API.get(
                          "/Employee/view",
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
      
  
  
      useEffect(() =>{
          getData()
      }),[]


  return (
    <>
      <div className='bg-gray-50'>
      <h1 className='font-extrabold text-3xl p-8 ml-5'>Hello, <span className='text-blue-600'>Employee</span></h1>

      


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
    </>
  )
}

export default UserDashboard
