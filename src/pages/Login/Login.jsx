import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../provider/AuthContext';
import { toast } from 'react-toastify';
import GoogleLogin from '../../components/GoogleLogin';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const {logInUser} = use(AuthContext);
    const location = useLocation()
    const navigate = useNavigate()
    // console.log(location);

    const handleLogIn = (e) => {
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;

        logInUser(email, password)
        .then((result) => {
            const user = result.user;
            console.log('logged user', user);
            toast("User Login Successfull!") 
            navigate(`${location.state ? location.state : "/"}`)
        })
        .catch(error => {
            toast(error.message)
        })

    }



    const togglePassword = (e) => {
        e.preventDefault()
        setShowPassword(!showPassword)
    }


    return (
        <div className='flex items-center justify-center mt-10'>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
            <h3 className='text-xl font-semibold text-center'>Login to your Account</h3>
            <form onSubmit={handleLogIn}>
                <fieldset className="fieldset">
                    
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" />

                <label className="label">Password</label>
               <div className='relative'>
                        <input type={`${showPassword ? "text" : "password"}`} name='password' className="input" placeholder="Password" />
                        <button onClick={togglePassword} className="btn btn-xs absolute top-2 right-5">
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>


                <div><a className="link link-hover">Forgot password?</a></div>

                <button className="btn btn-neutral mt-4">Login</button>

                <p className='mt-3 text-center'>Don't have an Account? <Link to="/register" className='text-secondary font-semibold underline'>Register</Link> </p>
                </fieldset>
            </form>
            {/* google login */}
            <div className='text-center'>
                <GoogleLogin></GoogleLogin>
            </div>
        </div>
        </div>
        </div>
    );
};

export default Login;