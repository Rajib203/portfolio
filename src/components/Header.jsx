import React, { useEffect, useState } from 'react'
import { Link, Menu } from 'lucide-react';
import { X } from 'lucide-react';
import { Download } from "lucide-react";

function Header() {
    const[isMenuOpen,setIsOpen]=useState(false)
    const[isScrolled,setIsScrolled]=useState(false)

    useEffect(()=>{
        const handleScroll=()=>{
            setIsScrolled(window.scrollY> 50)
        };
        window.addEventListener("scroll",handleScroll);
        return()=>window.removeEventListener("scroll",handleScroll)
    },[])

    const scrollToSection=(href)=>{
        const element=document.querySelector(href);
        if(element)
        {
            element.scrollIntoView({behaviour:"smooth"})
        }
        setIsOpen(false)
    }
    const navItems=[
        {name:"Home",href:"#home"},
        {name:"About",href:"#about"},
        {name:"Skills",href:"#skills"},
        {name:"Projects",href:"#projects"},
        {name:"Contact",href:"#contact"},
    ]
  return (
    <header className={`fixed top-0 left-0 right-0 z-5 transition-all duration-all ${isScrolled ?'bg-slate-950 backdrop-blur-lg shadow-lg border-b border-slate-800 ':'bg-transparent'}`}>
        <div className='container mx-auto px-6 py-4 '>
            <div className='flex items-center justify-between'>
                <div className="tex-2xl font-bold">
                    <span className='text-green-600'> SK RAJIB</span>
                    <span className='text-white'> UDDIN</span>
                    <span className='text-green-600'>.</span>
                </div>
                <nav className='hidden md:flex space-x-8'>
                    {
                        navItems.map((item,index)=>{
                            return(
                                <button key={index} onClick={()=>scrollToSection(item.href)} className='text-gray-300 hover:text-green-400 transition-all duration-300 font-medium relative group' style={{animationDelay:`${index*0.1}s`}}>{item.name}
                                <span className='absolute -bottom-2 left-0 w-0 h-0.5 bg-green-400 transition-all duration-300 group-hover:w-full'></span>
                                </button>
                            )
                        })
                    }
                </nav>
                 <a href="/cv.pdf" download="Rajib-CV.pdf">
                         <button className='hidden md:flex items-center gap-2 bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-105'>
                             <Download className="w-5 h-5" />
                                    Download CV Now
                            </button>
                </a>
                {/* //mobile */}
                <button className='text-white md:hidden 'onClick={()=>setIsOpen(!isMenuOpen)}>
                    {isMenuOpen?<X size={24}/>:<Menu size={24}/>}                          
                </button>
            </div>
            {/* //mobile navigation */}
           {isMenuOpen &&(
            <nav className='md:hidden mt-4 pb-4 border-t border-slate-800 pt-4  bg-slate-800 rounded-lg shadow-lg'>
                 {
                        navItems.map((item,index)=>{
                            return(
                                <button key={index} className='block w-full text-left py-3 px-4 text-gray-100 hover:text-green-600 hover:bg-slate-700 transition-all duration-300 rounded-lg'>{item.name}</button>
                            )
                        })
                    }
                   <a href="/cv.pdf" download>
                        <button className="mt-4 w-full flex items-center justify-center gap-2 bg-green-600 text-white px-6   py-2.5 rounded-lg hover:bg-green-700 transition-all duration-300">
                             <Download className="w-5 h-5" />
                         Download CV Now
                        </button>
                    </a>
            </nav>
            )}
        </div>
    </header>
  )
};

export default Header
