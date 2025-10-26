import React from 'react'

export default function Tital(poops) {
    const {showT, showact, scolor} = poops;
  return (
    <div className='text-center text-3xl text-blue-500 font-bold underline'>
        {showT}
        <span style={{border:'2px solid black '}} className={`${scolor} rounded-lg ml-4 px-2`}>
        {showact} 
        </span>
        <hr className='w-4/5 mx-auto' />
        </div>
  )
}
