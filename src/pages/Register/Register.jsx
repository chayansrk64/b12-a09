import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../provider/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import GoogleLogin from '../../components/GoogleLogin';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';

const Register = () => {
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false);
    const {createUser, setUser, updateUserProfile, setLoading} = use(AuthContext);
    const navigate = useNavigate()


    const handleRegister = (e) => {
        e.preventDefault();
        
        const displayName = e.target.name.value;
        const photoURL = e.target.photoURL.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        // console.log({name, photoURL, email, password});

        // password validation
            const upperCase = /[A-Z]/;
            const lowerCase = /[a-z]/;
            const minLength = /^.{6,}$/;

            if (!upperCase.test(password)) {
                setError("Password must contain at least one uppercase letter");
                return;
            }
            if (!lowerCase.test(password)) {
                setError("Password must contain at least one lowercase letter");
                return;
            }
            if (!minLength.test(password)) {
                setError("Password must be at least 6 characters long.");
                return;
            }

            setError("")


        createUser(email, password)
        .then(result => {
            console.log(result.user);
            const user = result.user;
            // if(user && user.displayName == null){
            //     if(user.providerData){
            //         if(user.providerData[0]){
            //              if(user.providerData[0].providerId == "password"){
            //                 user.displayName = name
            //                 user.photoURL = photoURL
            //              }
            //         }
            //     }
            // }
            

            const profile = {
                displayName,
                photoURL
            }

            // update user profile
            updateUserProfile(profile)
            .then(() => {
                setUser({...user, displayName, photoURL})
                toast("User Updated Successfully!")
            })
            .catch(error => {
                setUser(user)
                toast(error.message)
            })
            .finally(() => setLoading(false))

            toast("User Created!")
            navigate('/') 

        })
        .catch(error => {
            console.log(error);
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
            <h3 className='text-xl font-semibold text-center'>Register to your Account</h3>
            <form onSubmit={handleRegister}>
                <fieldset className="fieldset">

                {/* name */}
                <label className="label">Name</label>
                <input type="text" name='name' className="input" placeholder="Your Name" />
                {/* email */}
                <label className="label">Photo URL</label>
                <input type="text" name='photoURL' className="input" placeholder="Photo URL" />
                {/* email */}
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" />
                {/* password */}
                <label className="label">Password</label>

                <div className='relative'>
                <input type={`${showPassword ? "text" : "password"}`} name='password' className="input" placeholder="Password" />
                <button onClick={togglePassword} className="btn btn-xs absolute top-2 right-5">
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
                </div>

                {error && <p className='text-red-500'>{error}</p>}
                <button className="btn btn-neutral mt-4">Register</button>
                
                <p className='mt-3 text-center'>Already have an account? <Link to="/login" className='text-secondary font-semibold underline'>Login</Link> </p>
                </fieldset>

            </form>
            {/* google login */}
            <div className='text-center'>
                <GoogleLogin></GoogleLogin>
            </div>

        </div>
        </div>
        <ToastContainer></ToastContainer>
        </div>
    );
};

export default Register;