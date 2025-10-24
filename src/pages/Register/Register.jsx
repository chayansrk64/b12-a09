import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../provider/AuthContext';
import { toast, ToastContainer } from 'react-toastify';

const Register = () => {
    const {createUser} = use(AuthContext);


    const handleRegister = (e) => {
        e.preventDefault();
        
        const name = e.target.name.value;
        const photoURL = e.target.photoURL.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log({name, photoURL, email, password});

        createUser(email, password)
        .then(result => {
            console.log(result.user);
            const user = result.user;
            if(user && user.displayName == null){
                if(user.providerData){
                    if(user.providerData[0]){
                         if(user.providerData[0].providerId == "password"){
                            user.displayName = name
                            user.photoURL = photoURL
                         }
                    }
                }
            }
            toast("User Created!")
        })
        .catch(error => {
            console.log(error);
            toast(error.message)
        })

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
                <input type="password" name='password' className="input" placeholder="Password" />

                <button className="btn btn-neutral mt-4">Register</button>

                <p className='mt-3 text-center'>Already have an account? <Link to="/login" className='text-secondary font-semibold underline'>Login</Link> </p>
                </fieldset>
            </form>
        </div>
        </div>
        <ToastContainer></ToastContainer>
        </div>
    );
};

export default Register;