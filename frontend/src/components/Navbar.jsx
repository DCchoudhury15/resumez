import React from 'react';
import { Link } from 'react-router-dom';
import { ProfileInfoCard } from './Cards.jsx';

const Navbar = () => {
    return (
        <div className='h-16 bg-[#0c0a12]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50'>
            <div className='max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-5'>
                <Link to='/' className='flex items-baseline gap-1 font-serif text-2xl italic text-white'>
                    resumez<span className='not-italic text-violet-400'>.</span>
                </Link>
                <ProfileInfoCard />
            </div>
        </div>
    );
};

export default Navbar;
