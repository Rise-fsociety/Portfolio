import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'

const Contact = () => {
const web3ApiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
console.log("API key:", web3ApiKey);

const [result, setResult] = useState("");

const onSubmit = async (event) => {
  event.preventDefault();
  setResult("Sending....");

  const formData = new FormData(event.target);
  formData.append("access_key", web3ApiKey);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (data.success) {
    setResult("Form Submitted Successfully");
    event.target.reset();
  } else {
    console.log("Error", data);
    setResult(data.message);
  }
};
  return (
    <div id='contact' className="w-full px-[12%] py-10 scroll-mt-20 bg-no-repeat bg-center bg-[url('/footer-bg-color.png')] dark:bg-none">
       <p className='Ovo text-center'>My Portofolio</p>
        <p className='text-3xl sm:text-5xl text-center'>My Latest Work</p>
        <p className='Ovo text-center max-w-2xl mx-auto mt-4 mb-12'>I am fronted developer from Ashgabat with 1 year experience.I gratuated 
            Sanly Bilim bootcamp 100% l have so much potential to learn fronted and backend
        </p>
       <form onSubmit={onSubmit} className='max-w-2xl mx-auto'>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 mt-10 mb-8'>

            <input type="text" placeholder='Enter Your Name' required
             className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600
             bg-white text-black dark:bg-[#1e1e1e] dark:text-white
             placeholder-gray-400 dark:placeholder-gray-500
             focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all duration-200" name='name'/>

            <input type="email" placeholder='Enter Your Email' required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600
             bg-white text-black dark:bg-[#1e1e1e] dark:text-white
             placeholder-gray-400 dark:placeholder-gray-500
             focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all duration-200" name='email'/>

        </div>

        <textarea rows='6' placeholder='Enter Your Message' required
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600
             bg-white text-black dark:bg-[#1e1e1e] dark:text-white
             placeholder-gray-400 dark:placeholder-gray-500
             focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all duration-200" name='message'></textarea>

        <button type='submit'
        className='bg-black/80 py-3 px-8 w-max flex items-center justify-between gap-2 text-white m-auto rounded-full
         hover:bg-black duration-400'>
          Submit Now <Image src={assets.right_arrow_white} alt="img" className="w-4"/></button>
       </form>
       <p className='mt-4'>{result}</p>
    </div>
  )
}

export default Contact