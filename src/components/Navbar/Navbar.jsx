import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userimg from "../../assets/user.png"
import { AuthContext } from '../../Firebase/AuthProvider/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {

    const {user, signOutUser} = use(AuthContext);
    const handleSignout = ()=>{
        signOutUser().then(res=>{
            console.log(res);
            toast.success("LogOut Success")
        })
    }

    return (
        <div className='flex justify-between items-center'>
            <div className="">{user ? user.email : ""}</div>
            <div className="nav flex gap-3">
                <NavLink to={'/'} className="text-accent">Home</NavLink>
                <NavLink to={'/about'} className="text-accent">About</NavLink>
                <NavLink to={'/career'} className="text-accent">Career</NavLink>
            </div>
            <div className="login-btn flex gap-3">
                <img className='w-[40px] h-[40px] rounded-full' src={userimg} alt="" />
                {
                    user ? <Link onClick={handleSignout} to={'/'} className='bg-primary rounded-lg px-8 py-2 font-semibold text-white cursor-pointer'>LogOut</Link> : <Link to={'/auth/login'} className='bg-primary rounded-lg px-8 py-2 font-semibold text-white cursor-pointer'>LogIn</Link>
                }
            </div>
        </div>
    );
};

export default Navbar;