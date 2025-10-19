import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../AuthProvider/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {

    const {signIn, setUser} = use(AuthContext);

    const handleLogin = (e)=>{
        e.preventDefault();
        const email = e.target.email.value
        const password = e.target.password.value;
        
        signIn(email, password).then(result =>{
            const user = result.user;
            setUser(user);
            toast.success("Login Success") 
        }).catch(err=>{
            console.log(err)
        })

    }

    return (
         <div className='flex justify-center items-center min-h-screen'>
            <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className='text-center text-2xl py-4 font-bold'>Log In Now</h1>
      <div className="card-body">
        <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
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
          <Link className="btn btn-neutral mt-4">Login</Link>

            <p>Not have an any account ? <Link to={'/auth/register'}  className='text-blue-400 font-bold hover:text-blue-700'>Register Now</Link></p>

        </fieldset>
        </form>
      </div>
    </div>
         </div>
    );
};

export default Login;