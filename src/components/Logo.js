import React from 'react'

const Logo = () => {
  return (
    <div className="w-fit flex items-center p-4 gap-1">
      <svg className='inline'
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        width="40"
        height="40"
      >
        <rect x="4" y="4" width="56" height="56" rx="12" ry="12" />

        <g transform="scale(-1,1) translate(-64,0)">
          <path d="M32 18c-5 0-9 3-9 8 0 3 2 5 5 6 3 1 4 2 4 5v2" />
          <circle cx="32" cy="46" r="2.5" fill="currentColor" />
        </g>
      </svg>
      <h1 className='font-inter inline font-bold text-xl'>KeyStrike</h1>
    </div>
  )
}

export default Logo