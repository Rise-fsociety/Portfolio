import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Work = ({isDark}) => {
  return (
    <div id='work' className="w-full px-[12%] py-10 scroll-mt-20">
        <p className='Ovo text-center'>My Portofolio</p>
        <p className='text-3xl sm:text-5xl Ovo text-center'>My Latest Work</p>
        <p className='Ovo text-center max-w-2xl mx-auto mt-4 mb-12'>I am fronted developer from Ashgabat with 1 year experience.I gratuated Sanly Bilim bootcamp 100%</p>
       <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] my-10 gap-5'>
         {workData.map((project,index) => (
            <div key={index} className='aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative cursor-pointer group'
             style={{backgroundImage:`url(${project.bgImage})`}}>
                <div className='bg-white dark:bg-black/80 w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 duration-500  py-3
                px-5 flex items-center justify-between group-hover:bottom-10'>
                      <div>
                        <h2 className='font-semibold'>{project.title}</h2>
                         <p className='text-sm text-gray-700 dark:text-white/70'>{project.description}</p>
                      </div>
                       <div className='border rounded-full border-black w-9 aspect-square flex items-center justify-center
                       shadow-[2px_2px_0_#000] group-hover:bg-lime-300  dark:group-hover:bg-lime-800 transition '>
                          <Image src={isDark ? assets.project_icon_dark : assets.send_icon} alt='img' className='w-5'/>
                        </div>
                </div>
            </div>
         ))}
       </div>
        <a href="" className='w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full
        py-3 px-10 mx-auto my-20 hover:bg-[#fcf4ff] dark:bg-white dark:hover:bg-gray-200 duration-700'>
           Show More <Image src={assets.right_arrow_bold} alt='img' className='w-4'/>
        </a>
    </div>
  )
}

export default Work