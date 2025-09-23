import React from 'react';
import { FaFacebookF, FaInstagram, FaRss } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiShoppingBag } from 'react-icons/fi';

const Contact = () => {
    return (
       <div className='bg-white shadow-md'>
         <div className='container flex flex-col text-[#4B4870] space-y-6   mx-auto px-20 justify-center items-center   py-14 mb-12'>
            <h1 className='text-4xl font-bold font-serif '>Subscribe to <span className='text-[#FF4C60]'>M</span>aktub</h1>
            <p>Get the latest posts delivered right to your email.</p>
            <div>
                <input type="text" placeholder='Enter Your Email' className='border border-gray-300 px-3 py-2 bg-[#F9F9FE] w-75'/>
                <button className='bg-[#4B4870] px-4 py-2 border text-white font-semibold ml-0'>Submit</button>
            </div>
            <div>
                <div className='flex gap-5 text-2xl'>
                    <FiShoppingBag />
                    <FaFacebookF className='text-blue-700' />
                    <FaXTwitter />
                    <FaInstagram className='text-pink-600' />
                    <FaRss className='text-orange-600' />
                </div>
            </div>
        </div>
       </div>
    );
};

export default Contact;