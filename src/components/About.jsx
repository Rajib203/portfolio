import React from 'react';
import pic from '../assets/rj.jpg';
import { GraduationCap, School } from 'lucide-react'; // ⬅️ install via: npm install lucide-react

function About() {
  return (
    <section id='about' className='py-24 bg-slate-950 relative overflow-hidden'>
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-transparent via-green-600/5 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 py-4">
        <div className="container px-6 relative z-10">
          <div className='grid lg:grid-cols-2 gap-16 items-center'>

            {/* Left side photo */}
            <div className='relative transition-all duration-1000'>
              <div className='relative group'>
                <div className='w-full max-w-md mx-auto'>
                  <div className='relative border-4 border-green-500 rounded-2xl p-2 group-hover:border-green-400 transition-all duration-300'>
                    <img src={pic} alt="Profile" className='w-full rounded-full transition-all duration-500 group-hover:scale-105' />
                    <div className='absolute inset-2 bg-gradient-to-tr from-green-600/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500'></div>
                    <div className='absolute -top-6 -right-6 w-12 h-12 bg-red-600/20 rounded-full'></div>
                    <div className='absolute -bottom-6 -left-6 w-8 h-8 bg-blue-600/20 rounded-full'></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side content */}
            <div className='space-y-10 animate-fade-in-up delay-200'>

              {/* Why You Should Hire Me Section */}
              <div className='space-y-4'>
                <p className='text-green-400 font-semibold text-lg tracking-wide'>
                  About Us
                </p>
                <h2 className='text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500'>
                  Why You Should Hire Me ?
                </h2>
                <p className='text-gray-300 text-lg leading-relaxed'>
                  I’m a full-stack developer who builds clean, responsive, and user-friendly web apps using HTML, CSS, JavaScript, React,Node.js and jQuery.
                </p>
                <p className='text-gray-300 text-lg leading-relaxed'>
                  I solve problems with code, adapt quickly, and deliver fast, reliable results — making me a smart choice for your team or project.
                </p>
              </div>

              {/* Education Timeline */}
              <div>
                <h3 className='text-2xl font-bold text-white mb-4 border-b border-green-500 pb-1 inline-block'>
                  🎓 Education Timeline
                </h3>
                <div className='relative border-l-4 border-green-500 pl-6 space-y-8'>

                  {/* College */}
                  <div className='relative'>
                    <div className='flex items-start gap-4'>
                      <div className='mt-1 bg-green-500 text-white p-2 rounded-full shadow-md'>
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <h4 className='text-xl font-semibold text-white'>
                          FUTURE INSTITUTE OF TECHNOLOGY
                        </h4>
                        <p className='text-gray-400 text-sm'>B.Tech in Computer Science & Engineering(2022-2026)</p>
                      </div>
                    </div>
                  </div>

                  {/* HS School */}
                  <div className='relative'>
                    <div className='flex items-start gap-4'>
                      <div className='mt-1 bg-blue-500 text-white p-2 rounded-full shadow-md'>
                        <School size={20} />
                      </div>
                      <div>
                        <h4 className='text-xl font-semibold text-white'>MOHISHAGERIA A.M.A HIGH MADRASHAH</h4>
                        <p className='text-gray-400 text-sm'>Completed Higher Secondary (Science Stream)</p>
                      </div>
                    </div>
                  </div>

                  {/* 10th School */}
                  <div className='relative'>
                    <div className='flex items-start gap-4'>
                      <div className='mt-1 bg-yellow-500 text-white p-2 rounded-full shadow-md'>
                        <School size={20} />
                      </div>
                      <div>
                        <h4 className='text-xl font-semibold text-white'>SARISHAKHOLA SAMIRUDDIN HIGH SCHOOL</h4>
                        <p className='text-gray-400 text-sm'>Completed Secondary Education (10th)</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>  
        </div>
      </div>
    </section>
  );
}

export default About;
