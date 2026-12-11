import React from 'react'
import { useNavigate} from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'


const ProtectedRoute = ({children, allowedRoles}) => {

    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    if(!token){
        navigate('/login')
    }


    try{
        const decoded = jwtDecode(token)

        if(decoded.exp*1000 < Date.now()){
            localStorage.removeItem(token)
            alert("Token Expired")
            navigate('/login')
        }

        if(!allowedRoles.includes(decoded.role)){
            alert("You are not permitted !")
            navigate('/login')
        }

        return children

    }catch(e){
        localStorage.removeItem(token)
        console.log(e)
    }

  
}

export default ProtectedRoute
