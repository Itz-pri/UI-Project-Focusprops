import React from 'react'
import NavBar from './NavBar'
import Content from './Content'

const Section1 = (props) => {
  console.log(props.user)
  return (
    <div className='h-screen w-full'>
      <NavBar/>
      <Content user = {props.user} />
    </div>
  )
}

export default Section1
