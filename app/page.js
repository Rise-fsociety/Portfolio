'use client'
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

 useEffect(() => {
  if(isDark){
    document.documentElement.classList.add('dark')
    localStorage.theme = 'dark'
  }else{
    document.documentElement.classList.remove('dark')
    localStorage.theme = 'light'
  }
 },[isDark])

  useEffect(() => {
    if (localStorage.theme === "dark" || 
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
    } else {
      setIsDark(false);
    }
  }, []);

  return (
    <>
      <NavBar isDark={isDark} setIsDark={setIsDark} />
      <Header isDark={isDark}/>
      <About isDark={isDark}/>
      <Services isDark={isDark}/>
      <Work isDark={isDark}/>
      <Contact isDark={isDark}/>
      <Footer isDark={isDark}/>
    </>
  );
}
