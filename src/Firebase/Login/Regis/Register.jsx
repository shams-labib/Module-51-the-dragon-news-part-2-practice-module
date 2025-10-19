import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../AuthProvider/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {

    const {createUser, setUser} = use(AuthContext);


   const handleRegister = (e)=>{
        e.preventDefault();
        const email = e.target.email.value
        const password = e.target.password.value;
        const name = e.target.name.value;
        
        createUser(email, password).then(result => {
            const user = result.user;
            setUser(user);
            toast.success("Register Success")
        }).catch(err => {
            console.log(err)
        })

    }

    return (
         <div className='flex justify-center items-center min-h-screen'>
            <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className='text-center text-2xl py-4 font-bold'>Register Now</h1>
      <div className="card-body">
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
          <label className="label">Name</label>
          <input
          name='name' 
          type="name" 
          className="input" 
          placeholder="Your name" />
          <label className="label">Email</label>
          <input
          name='email' 
          type="email" 
          className="input" 
          placeholder="Email" />
          <label className="label">Password</label>
          <input
          name='password' 
          type="password" 
          className="input" 
          placeholder="Password" />

          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register Now</button>

          <p>Already have an account ? <Link to={'/auth/login'}  className='text-blue-400 font-semibold hover:text-blue-700'>Log In</Link></p>
        </fieldset>
        </form>
      </div>
    </div>
         </div>
    );
};

export default Register;