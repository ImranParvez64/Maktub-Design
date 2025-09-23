import React, { useEffect, useState } from 'react';
import { FaGripfire } from 'react-icons/fa';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import { IoChatbubbleOutline } from 'react-icons/io5';

const Hero = () => {
    const [posts, setPosts] = useState([]);
    const [categorys, setCatagorys] = useState();
    const [news, setNews] = useState();




    useEffect(() => {
        fetch("Post.json")
            .then(res => res.json())
            .then(data => {
                setPosts(data),
                setNews(data[0])
            }
        )
    }, [])

    function handleCategories(category) {
        setCatagorys(category);
    }
    function handleNews(data) {
        setNews(data);
    }
    const filterCat = categorys ? posts.filter(post => post.category == categorys) : posts;

    


    return (
        <div>
            <div className='flex justify-between container mx-auto px-20 mb-10'>
                {/* left */}
                <div className='w-[66%]'>
                    {
                        <div className='font-semibold p-10 bg-white shadow-md'>
                            <div className='flex gap-6'>
                                <img className='w-[140px] h-[135px]' src={news?.image} alt="" />
                                <div>
                                    <h1 className='text-4xl  text-[#4B4870]'>{news?.title}</h1>
                                    <div className='flex justify-start  gap-3 items-center mt-4 text-gray-500'>
                                        <p>{news?.date_published}</p>
                                        <HiOutlineArrowNarrowRight className='text-[#FF4C60]'/>
                                        <p>{news?.read_time}</p>
                                        <IoChatbubbleOutline className='text-[#FF4C60]'/>
                                        <p>{news?.comments_count}</p>
                                        <FaGripfire className='text-[#FF4C60]' />
                                        <p>{news?.views}</p>
                                    </div>
                                </div>

                            </div>
                            <p className='mt-6 text-gray-500'>{news?.excerpt}{news?.content}</p>
                            <div className='flex justify-between items-center mt-8 text-gray-500 text-sm'>
                                <h3><span className='text-pink-500'>#</span>{news?.category}</h3>
                                <div className='flex justify-center items-center gap-4'>
                                    <img className='w-10 rounded-full' src={news?.author_img} alt="" />
                                <p>{news?.author_name}</p>
                                </div>
                            </div>
                        </div>
                    }

                </div>
                {/* 1st step */}
                {/* right */}
                <div className=' w-[30%]'>
                    <h1 className='mb-4 text-3xl font-semibold text-[#4B4870] border-b border-gray-400'>Recent Posts </h1>
                    <div className='grid grid-cols-3 gap-2'>
                        {
                            // ইউনিক ক্যাটেগরি বের করা
                            [...new Set(posts.map(post => post.category))].map((category, index) => (
                                <div key={index} className='text-center text-white font-semibold cursor-pointer hover:bg-indigo-600 rounded-md bg-[#FF4C60]'>
                                    <h1 onClick={() => handleCategories(category)}>{category}</h1>
                                </div>
                            ))
                        }
                    </div>
                    <div className='mt-5'>
                        {
                            filterCat.map(post => (
                                <div className="font-semibold flex gap-4 mb-4">
                                    <img className='w-[105px] h-[90px]' src={post.image} alt="" />
                                    <div className='space-y-3'>
                                        <h1 onClick={() => handleNews(post)} className='text-[#4B4870]'>{post.title}</h1>
                                        <h3 className='text-gray-400'>{post.date_published}</h3>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;