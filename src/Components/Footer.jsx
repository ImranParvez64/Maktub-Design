import React, { useEffect, useState } from 'react';
import { FaFacebookF, FaInstagram, FaRss } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiShoppingBag } from 'react-icons/fi';

const Footer = () => {
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        fetch("Post.json")
            .then(res => res.json())
            .then(data => setPosts(data))
    }, [])
    return (
        <div className='container mx-auto'>
            <div className='grid grid-cols-4 mb-10'>
                {/* 1 */}
                <div className='col-span-1'>
                    <div className='flex justify-center items-center gap-4'>
                        <h1 className='text-2xl font-semibold text-[#454360]'>Latest Articles</h1>
                        <div className='w-24 h-1 border-b-2 border-red-500'></div>
                    </div>
                    <div className='mt-5'>
                        {
                            posts.map(post => (
                                <div className="font-semibold flex gap-4 mb-4 ml-7">
                                    <img className='w-[50px] h-[50px]' src={post.image} alt="" />
                                    <div className='space-y-1'>
                                        <h1 className='text-[#4B4870] text-sm'>{post.title}</h1>
                                        <h3 className='text-gray-400 text-sm'>{post.date_published}</h3>
                                    </div>
                                </div>

                            ))
                        }
                    </div>
                </div>
                <div className='col-span-1'>
                    <div className='flex justify-center items-center gap-4'>
                        <h1 className='text-2xl font-semibold text-[#454360]'>Tag Cloud
                        </h1>
                        <div className='w-24 h-1 border-b-2 border-red-500'></div>
                    </div>
                    <div className='mt-5 flex flex-wrap ml-7'>
                        {
                            posts.map(post => (
                                <div className="font-semibold flex gap-4 mb-4 ml-7">
                                    <h1 className='text-sm px-2 bg-white shadow-md'><span className='text-orange-400 mr-2'>#</span>{post.category}</h1>
                                </div>

                            ))
                        }
                    </div>
                </div>
                <div className='col-span-1'>
                    <div className='flex justify-center items-center gap-4'>
                        <h1 className='text-2xl font-semibold text-[#454360]'>Follow Me!

                        </h1>
                        <div className='w-24 h-1 border-b-2 border-red-500'></div>
                    </div>
                    <div className='mt-5 flex flex-wrap ml-7'>
                        <div className='flex gap-5 text-2xl ml-5'>
                            <div className='bg-blue-700  shadow-xl p-4'>
                                <FaFacebookF className='text-white' />
                            </div>
                            <div className='bg-black text-white shadow-xl p-4 '>
                                <FaXTwitter />
                            </div>
                            <div className='bg-pink-600 text-white shadow-xl p-4 '>
                                <FaInstagram />
                            </div>
                            <div className='bg-orange-500 text-white shadow-xl p-4 '>
                                <FaRss />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='col-span-1'>
                    <div className='flex justify-center items-center gap-4'>
                        <h1 className='text-2xl font-semibold text-[#454360]'>About Me

                        </h1>
                        <div className='w-24 h-1 border-b-2 border-red-500'></div>
                    </div>
                    <div className='mt-5 flex flex-wrap ml-7'>
                        <div className='font-semibold text-gray-700'>
                            <div className='flex justify-center items-center gap-5 '>
                                <img src="/src/assets/avatar-10.jpg" className='rounded-full w-[30%]' alt="" />
                                <div >
                                    <h1 className='text-2xl'>Jonathon Doe</h1>
                                    <p>Founder & Editor</p>
                                </div>
                            </div>
                            <div className='mt-2 ml-6'>
                                <p>Hello! My name is Jonathan Doe working from Chile. I create some Ghost and Wordpress themes for differents markets, also, i offer live support via our ticket system.</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* 1 */}

            </div>
            <div className='text-center space-y-6 font-semibold text-[#4B4870] mb-8'>
                <h1 className='text-6xl font-bold font-serif'><span className='text-[#FF4C60]'>M</span>aktub</h1>
                <p>Published with BdCalling Academy 2025</p>
                <p>React created by Imran Parvez</p>
            </div>
        </div>
    );
};

export default Footer;