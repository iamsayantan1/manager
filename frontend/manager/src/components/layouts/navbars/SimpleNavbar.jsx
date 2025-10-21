import React, { useState } from 'react';

const applicationName = "Manager";
const navigation = [
  { name: 'System Configuration', href: '#', current: true },
  { name: 'DSA', href: '#', current: false },
  { name: 'System Design', href: '#', current: false },
]

export default function SimpleNavbar() {
  return (
    <>
        <div className='bg-gray-50 min-h-screen'>

            {/* Primary Navigation Bar */}
            <nav className='bg-white shadow-lg sticky top-0 z-50'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex justify-between items-center h-16'>

                        {/* Logo */}
                        <div className='flex-shrink-0'>
                            <a href="#" class="text-xl font-bold text-primary tracking-wider rounded-lg p-1">
                                {applicationName}
                            </a>
                        </div>

                        {/* Desktop menu links */}
                        <div className='hidden md:ml-6 md:flex md:space-x-4'>
                            {
                                navigation.map(menu => (
                                    <a key={menu.name} href={menu.href} className={menu.current ? 'nav-link text-gray-700 hover:bg-gray-100 px-3 py-2 font-medium text-blue-600 font-bold' : 'nav-link text-gray-700 hover:bg-gray-100 px-3 py-2 font-medium'}>
                                        {menu.name}
                                    </a>
                                ))
                            }
                        </div>

                        {/* Search Bar and Profile Icon */}
                        <div class="hidden md:flex items-center space-x-4">
                            <div class="relative">
                                <input type="text" placeholder="Search..." class="pl-3 pr-10 py-1.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm">
                                <svg class="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <button class="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-bold text-lg">
                                P
                            </button>
                        </div>

                        {/* Profile */}
                        <div>

                        </div>

                    </div>
                </div>
            </nav>
        </div>
    </>
  )
}