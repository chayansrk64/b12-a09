import React, { use } from 'react';
import { AuthContext } from '../../provider/AuthContext';
import { Link } from 'react-router';

const MyProfile = () => {

    const {user} = use(AuthContext);
    console.log(user);

    return (
        <div>
            <h3 className='text-xl font-semibold'>My Profile </h3>
            <div>
                <div className="card card-side bg-base-100 shadow-sm my-5" >
                <figure>
                    <img
                    src={user?.photoURL}
                    alt="Movie" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{user?.displayName}</h2>
                    <p>{user?.email}</p>
                    <div className="card-actions justify-end">
                    <Link to="/update-profile" className="btn btn-primary">Update Profile</Link>
                    </div>
                </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;