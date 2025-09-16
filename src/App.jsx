import { Image } from 'lucide-react'
import React from 'react'

export const App = () => {
  return (
    <div className='bg-gray-200 h-screen flex items-center justify-center'>
      <div className='bg-white rounded-xl p-4 grid grid-cols-4 gap-x-12 gap-y-6 shadow-lg'>
        <button className='border border-blue-500 w-18 h-18 rounded-lg border-2 hover:scale-120 duration-200'>
          <Image className='w-8 h-8 text-blue-500 ' />
        </button>

        <button className='text-xl font-bold border border-rose-600 text-rose-600  w-16 h-16 rounded-lg border-2 hover:scale-120 duration-200'>
          hh
        </button>

        <button className='font-semibold border border-green-400 text-gren-400 w-16 h-16 rounded-lg border-2 hover:scale-120 duration-200'>
          subtitle
        </button>

        <button className='text-sm border border-amber-400 text-amber-400 w-16 h-16 rounded-lg border-2 hover:scale-120 duration-200'>
          small
        </button>

        <div className='p-8 rounded-lg col-span-4 h-[250px]'>

        </div>
      </div>
    </div>
  )
}

export default App
