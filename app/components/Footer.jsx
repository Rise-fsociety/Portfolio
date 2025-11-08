import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = ({isDark}) => {
  return (
    <div>
        <div className='mt-20'>
            <Image src={isDark ? assets.logo_dark : assets.logo} alt='img' className='w-36 mx-auto mb-2'/>
            <div className='w-max flex items-center mx-auto gap-2'>
                <Image src={assets.mail_icon} alt='img' className='w-6'/>
                yhlasashyrov21@gmail.com
            </div>
        </div>
        <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-12'>
           <p className="text-xl sm:text-2xl font-semibold">&copy;{new Date().getFullYear()} &laquo;Yhlas Ashyrov&raquo;</p>
          <ul className='flex items-center gap-10 justify-center'>
            <li><a target='_blank' href="https://www.youtube.com/watch?v=eEc3rMLixSE&t=3048s">Github</a></li>
            <li><a target='_blank' href="https://www.youtube.com/watch?v=eEc3rMLixSE&t=3048s">Instagram</a></li>
            <li><a target='_blank' href="https://www.youtube.com/watch?v=eEc3rMLixSE&t=3048s">Twitter</a></li>
          </ul>
        </div>
    </div>
  )
}

export default Footer