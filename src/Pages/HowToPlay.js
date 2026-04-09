import React from 'react'

const HowToPlay = () => {
  return (
    <div  className='w-200 h-150 flex flex-col bg-[#FFFFFF] rounded-2xl p-12 gap-2 shadow-2xl '>
      <h1 className='font-inter font-bold text-4xl mb-5'>How to play ?</h1>
      <ol className='font-inter text-gray-500 p-4 leading-8'>
        <li>1.Press the start Button at the Home page.</li>
        <li>2.Random keys would appear on the screen.</li>
        <li>3.Press the key on your keyboard.</li>
      </ol>
    </div>
  )
}

export default HowToPlay