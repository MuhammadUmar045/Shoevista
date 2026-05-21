import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Search from './Search';
import { useWishList } from './context/WishListContext';
import { useCart } from './context/CartContext';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { list } = useWishList();
    const { cartList } = useCart();

    // Toggle the menu
    const toggleMenu = () => setIsOpen(prev => !prev);

    return (
        <nav className='sticky top-0 z-40 border-b border-white/60 bg-white/90 text-sm shadow-sm backdrop-blur'>
            <div className='flex flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between'>
                <div className='flex items-center justify-between'>
                <Link
                    to="/"
                    className="text-xl font-extrabold tracking-tight text-slate-900"
                    onClick={toggleMenu}
                >
                    ShoeVista
                </Link>

                <button
                    onClick={toggleMenu}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                    className="md:hidden flex items-center rounded-full border border-slate-200 bg-white p-2 text-slate-700"
                >
                    {
                        isOpen ? (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M3 21.32L21 3.32001" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M3 3.32001L21 21.32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                            </svg>
                        )
                    }
                </button>
                </div>
            </div>

            <div className={`flex flex-col gap-4 px-4 pb-4 md:flex-row md:items-center md:justify-between ${isOpen ? 'block' : 'hidden md:flex'}`}>
                <ul className='flex flex-col md:flex-row md:gap-2 md:pr-4'>
                    {['/', '/shoes/men', '/shoes/women', '/shoes/kids', '/about-us'].map((path, index) => {
                        const labels = ['Home', 'Men', 'Women', 'Kids', 'About Us'];
                        return (
                            <li key={path} className='rounded-full transition hover:bg-slate-100'>
                                <NavLink
                                    to={path}
                                    onClick={toggleMenu}
                                    end={path === '/'}
                                    className={({ isActive }) => `block rounded-full px-4 py-2 transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
                                >
                                    {labels[index]}
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-end">
                    <Search />
                    <div className='flex items-center gap-4 self-end md:self-auto'>
                        <NavLink
                            to="/wishlist"
                            onClick={toggleMenu}
                            className="rounded-full border border-slate-200 bg-white p-2 transition hover:border-slate-300 hover:bg-slate-50"
                        >
                            <div className='relative'>
                                <span className='absolute -right-1 -top-1 rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white'>
                                    {list.length > 0 ? list.length : ''}
                                </span>
                                <svg className="h-5 w-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M21 8.25c0 5.25-9 11.25-9 11.25S3 13.5 3 8.25A4.5 4.5 0 0 1 7.5 3.75c1.74 0 3.29.98 4.5 2.46A5.97 5.97 0 0 1 16.5 3.75 4.5 4.5 0 0 1 21 8.25Z" />
                                </svg>
                            </div>
                        </NavLink>
                        <NavLink
                            to="/cart"
                            onClick={toggleMenu}
                            className="rounded-full border border-slate-200 bg-white p-2 transition hover:border-slate-300 hover:bg-slate-50"
                        >
                            <div className='relative'>
                                <span className='absolute -right-1 -top-1 rounded-full bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-white'>
                                    {cartList.length > 0 ? cartList.length : ''}
                                </span>
                                <svg className="h-5 w-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M2.25 3h1.5l2.2 11a1.5 1.5 0 0 0 1.48 1.2h8.72a1.5 1.5 0 0 0 1.47-1.19l1.56-7.81H6.17" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d="M9.75 20.25a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Zm7.5 0a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z" />
                                </svg>
                            </div>
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;