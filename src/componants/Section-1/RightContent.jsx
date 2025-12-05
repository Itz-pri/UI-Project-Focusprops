import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
    return (
        <div className="h-full w-3/4 p-8 flex gap-3 overflow-auto">
            {props.user.map(function (elem,idx) {
                return <RightCard img={elem.img} tag={elem.tag} key={idx} id={idx+1} bgcolor={elem.bgcolor}/>
            })}

        </div >

    )
}

export default RightContent
