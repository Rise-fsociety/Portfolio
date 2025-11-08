import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

const NavBar = ({ isDark, setIsDark }) => {
  const myRef = useRef();
  const [isScroll, setIsScroll] = useState(false);

  const openMenu = () => {
    myRef.current.style.transform = "translateX(-16rem)";
  };

  const closeMenu = () => {
    myRef.current.style.transform = "translateX(16rem)";
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setIsScroll(scrollY > 50);
    });
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="img" className="w-full" />
      </div>
      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 ${
          isScroll
            ? "bg-opacity-50 backdrop-blur-lg shadow-sm dark:bg-black dark:shadow-white/40"
            : ""
        }`}
      >
        <a href="#top">
          <Image
            src={isDark ? assets.logo_dark : assets.logo}
            alt="logo"
            className="w-28 cursor-pointer mr-14"
          />
        </a>

        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${
            isScroll
              ? ""
              : "bg-[#fcf4ff] shadow-sm bg-opacity-50 dark:border dark:border-white/50 dark:bg-transparent" }`}>
          <li>
            <a className="Ovo" href="#top">
              Home
            </a>
          </li>
          <li>
            <a className="Ovo" href="#about">
              About Me
            </a>
          </li>
          <li>
            <a className="Ovo" href="#services">
              Services
            </a>
          </li>
          <li>
            <a className="Ovo" href="#work">
              My Work
            </a>
          </li>
          <li>
            <a className="Ovo text-s" href="#contact">
              Contact Me
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <button onClick={toggleTheme}>
            <Image
              src={isDark ? assets.sun_icon : assets.moon_icon}
              alt="icon"
              className="w-6"
            />
          </button>
          <a
            href="#contact"
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 dark:border-white/50"
          >
            Contact
            <Image
              src={isDark ? assets.arrow_icon_dark : assets.arrow_icon}
              alt="icon"
              className="w-3"
            />
          </a>

          <button className="block md:hidden ml-3" onClick={openMenu}>
            <Image src={isDark ? assets.menu_white :assets.menu_black} alt="" className="w-6" />
          </button>
        </div>

        <ul
          ref={myRef}
          className={`flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen ${isDark ? 'bg-primary-dark transition duration-500' : 'bg-rose-50 transition duration-500'}`}
        >
          <div className="absolute right-6 top-6 ">
            <Image
              src={isDark ? assets.close_white : assets.close_black}
              alt="img"
              className="w-5 cursor-pointer"
              onClick={closeMenu}
            />
          </div>
          <li>
            <a  className="Ovo active" onClick={closeMenu} href="#top">
              Home
            </a>
          </li>
          <li>
            <a  className="Ovo active" onClick={closeMenu} href="#about">
              About Me
            </a>
          </li>
          <li>
            <a  className="Ovo active" onClick={closeMenu} href="#services">
              Services
            </a>
          </li>
          <li>
            <a  className="Ovo active" onClick={closeMenu} href="#work">
              My Work
            </a>
          </li>
          <li>
            <a  className="Ovo active" onClick={closeMenu} href="#contact">
              Contact Me
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default NavBar;
