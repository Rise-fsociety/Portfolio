import { assets, serviceData} from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Services = () => {
  return (
    <div id='services' className="w-full px-[12%] py-10 scroll-mt-20">
        <p className='Ovo text-center'>What l offer</p>
        <p className='text-3xl sm:text-5xl Ovo text-center'>My Services</p>
        <p className='Ovo text-center max-w-2xl mx-auto mt-4 mb-12'>I am fronted developer from Ashgabat with 1 year experience.I gratuated Sanly Bilim bootcamp 100%</p>
            <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 my-10'>
            {serviceData.map(({title,description,icon,link},index) => (
                <div key={index} className='border p-6 rounded-xl border-gray-700 dark:border-white cursor-pointer
                 hover:bg-[#fcf4ff] dark:hover:bg-black/80 hover:-translate-y-1 hover:shadow-[4px_4px_0_#000]  duration-500'>
                    <Image src={icon} alt='img' className='w-10'/>
                    <h3 className='text-2xl my-4 text-gray-700 dark:text-white'>{title}</h3>
                    <p className='text-sm text-gray-600 leading-5 dark:text-white/60'>{description}</p>
                    <a href={link} className='flex items-center gap-2 text-sm mt-5'>Read More <Image src={assets.right_arrow} alt='img' className='w-4'/></a>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Services