import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify';

const AuthLayout = () => {
    return (
        <div className='min-h-screen bg-base-200'>
            <header className='w-11/12 mx-auto py-7'>
                <Navbar>

                </Navbar>
            </header>
            <main className='w-11/12 mx-auto'>
                <Outlet>

                </Outlet>
            </main>

            <ToastContainer></ToastContainer>
        </div>
    );
};

export default AuthLayout;