import React from 'react'

const RightCard = (props) => {
    return (
        <div style={{borderColor:props.bgcolor}} className="h-full w-1/3 rounded-4xl overflow-hidden relative shadow-2xl border-4  shrink-0 ">
            <img className='object-cover h-full scale-105' src={props.img} alt="" />
            <div className="absolute h-full w-full left-0 top-0 flex justify-between flex-col p-10">
                <h2 style={{backgroundColor:props.bgcolor}} className='h-12 w-12 rounded-full flex justify-center items-center font-semibold text-2xl text-white'>{props.id}</h2>
                <div className='backdrop-blur-xs backdrop-opacity-70 rounded-4xl' >
                    <p className='mb-10 text-white tracking-wide font-semibold py-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea ratione impedit neque quam, voluptatibus corrupti?</p>
                    <div className="flex justify-between text-white">
                        <button style={{backgroundColor:props.bgcolor}} className=' rounded-full px-5 py-2 text-2xl' >{props.tag}</button>
                        <button style={{backgroundColor:props.bgcolor}} className="material-symbols-outlined rounded-full px-3 py-2">arrow_forward</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCard
