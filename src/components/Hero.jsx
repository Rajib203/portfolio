import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import React, { useEffect, useState } from "react";
import pic from '../assets/rj.jpg';
import { ReactTyped } from "react-typed";


function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100); // Ensures animation triggers after mount
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-slate-900 to-slate-900 pt-20 relative overflow-hidden"
    >
      {/* Background Blurs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-transparent via-green-600/5 to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-14 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className={`text-green-400 font-semibold text-lg transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                
              </p>

              <h1 className={`text-5xl md:text-7xl font-black text-white leading-tight transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                I'm <span className="text-green-400"><ReactTyped
            strings={["Full Stack Developer","Front-End Developer","Software Developer"]}
            typeSpeed={100}
            backSpeed={50}
            loop
          /></span>
                <br />
                <span className="text-white">Sk Rajib Uddin</span>
              </h1>

              <p className={`text-gray-300 text-lg leading-relaxed max-w-lg transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                Hi, I’m <span className="text-yellow-700">Sk Rajib Uddin</span>, an aspiring full stack developer. I create responsive and interactive web apps using modern technologies like HTML, CSS, JavaScript, jQuery,Node.js and ReactJS.
              </p>

              {/* Button */}
              <div className={`flex flex-wrap gap-4 pt-2 transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                <button className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 flex items-center gap-2 group shadow-lg hover:shadow-xl font-medium hover:scale-105">
                  Learn more
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Social Icons */}
              <div className={`flex gap-4 pt-2 transition-all duration-1000 delay-800 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                <a href="https://github.com/Rajib203" target="_blank" rel="noopener noreferrer"
                  className="h-12 w-12 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300 group hover:scale-110 hover:rotate-6">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/sk-rajib-uddin-a03442256/" target="_blank" rel="noopener noreferrer"
                  className="h-12 w-12 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300 group hover:scale-110 hover:rotate-6">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:your.skrajibuddin472@gmail.com"
                  className="h-12 w-12 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300 group hover:scale-110 hover:rotate-6">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="relative w-full max-w-lg mx-auto group">
              <img src={pic} alt="Rajib Uddin" className="w-md rounded-full shadow-2xl transition-all duration-500 group-hover:scale-105" />
              <div className="absolute -top-4 -right-4 h-20 w-20 bg-green-600 rounded-2xl opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500 rounded-full opacity-20"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
