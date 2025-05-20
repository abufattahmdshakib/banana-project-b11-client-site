import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
            <header>
                <Navbar></Navbar>
            </header>
            <main className=' px-2 py-5'>
                <Outlet></Outlet>
            </main>

        </div>
    );
};

export default AuthLayout;