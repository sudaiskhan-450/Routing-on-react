import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {

    const params = useParams();    

  return (
    <div>
      <h1  className='text-white px-100 py-45  text-4xl'>{params.coursesID} page is Opened now</h1>
    </div>
  )
}

export default CourseDetail
