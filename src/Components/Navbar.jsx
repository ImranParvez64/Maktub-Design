import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div className='container mx-auto px-50 py-10'>
                <div>
                    <ul className='flex justify-between px-6 py-3 gap-5 font-semibold text-[#4B4870] bg-white shadow-sm'>
                        <li><a href="">Home</a></li>
                        <li><a href="">Header Styles</a></li>
                        <li><a href="">Post Features</a></li>
                        <li><a href="">#Tag</a></li>
                        <li><a href="">Author</a></li>
                        <li><a href="">Features</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;