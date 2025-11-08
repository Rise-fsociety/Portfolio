import { infoList, toolsData } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const About = ({isDark}) => {
  return (
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg Ovo">Introdoction</h4>
      <h2 className="text-center text-5xl Ovo">About Me</h2>
      <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
        <div className="w-64 sm:w-80 rounded-3xl max-w-none">
          <Image
            src="/me.png"
            alt="user"
            width={700}
            height={100}
            className="rounded-3xl"
          />
        </div>
        <div className="flex-1">
          <p className="mb-10 max-w-2xl Ovo">
            I am fronted developer my goal is become full stack senior Goal
            Junior web developer aiming to become a Full-Stack Developer.
            Graduated from a web development bootcamp, actively practicing
            building modern apps with React and Next.js. Looking for remote
            opportunities to grow professionally in IT. <span className="font-Outfit">
              Skills - Frontend:
            React, Next.js, Redux Toolkit, RTK Query - Styling: Tailwind CSS,
            SCSS - API Work: Fetch, Axios, RTK Query - Tools: Git, GitHub, VS
            Code
            </span>
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {infoList.map(({icon,title,description,iconDark},index) => (
            <li key={index}className="border border-gray-300 rounded-2xl p-6 cursor-pointer 
            hover:bg-[#fcf4ff] hover:-translate-y-1 hover:shadow-[4px_4px_0_#000]  duration-500 dark:border-white dark:hover:shadow-white dark:hover:bg-black/50">
                <Image src={isDark ? iconDark :icon} alt="img" className="w-7 mt-3"/>
                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">{title}</h3>
                <p className="text-gray-600 text-sm dark:text-white">{description}</p>
              </li>
            ))}
          </ul>
          <h4 className="my-6 text-gray-700 Ovo dark:text-white">Tools l use</h4>
          <ul className="flex items-center gap-3 sm:gap-5">
            {toolsData.map((tool,index) => (
              <li key={index} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500">
                <Image src={tool} alt="img" className="w-5 sm:w-7"/>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
