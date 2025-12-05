import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Content = (props) => {
  return (
    <div className=' h-[89vh] flex gap-5 bg-gray-100'>
      <LeftContent/>
      <RightContent user = {props.user} />
    </div>
  )
}

export default Content
