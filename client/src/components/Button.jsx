import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Button({targetLink,textContent}) {
    
  const navigate = useNavigate()

  const handleClick = () =>{
    navigate(targetLink)
  }

  return (
    <button
    onClick={handleClick}
    className='bg-blue-700 min-w-3 py-2 px-4 rounded-md'>{textContent}</button>
  )
}

export default Button