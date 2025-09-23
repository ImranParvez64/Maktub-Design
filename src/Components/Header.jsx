import React from 'react';
import { FaFacebookF, FaInstagram, FaRss, FaSearch } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiShoppingBag } from 'react-icons/fi';

const Header = () => {
    return (
        <div>
            {/* Full div */}
            <div className='flex justify-between items-center container mx-auto px-20 pt-20 text-[#4B4870]'>
                <div className='flex gap-5 text-2xl'>
                    <FiShoppingBag />
                    <FaFacebookF className='text-blue-700'/>
                    <FaXTwitter />
                    <FaInstagram className='text-pink-600'/>
                    <FaRss className='text-orange-600'/>
                </div>
                <div>
                    <h1 className='text-6xl font-bold font-serif'><span className='text-[#FF4C60]'>M</span>aktub</h1>
                </div>
                <div>
                    <div  className=' bg-[#FF4C60] rounded-full w-10 h-10 flex justify-center items-center'>
                        <FaSearch className='text-white'/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;