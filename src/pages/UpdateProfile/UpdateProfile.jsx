import React, { use, useState } from "react";
import { AuthContext } from "../../provider/AuthContext";
import toast from "react-hot-toast";
 
const UpdateProfile = () => {
  const { user, setUser, updateUserProfile } = use(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "")
  const [loading, setLoading] = useState(false);


  const hanldeUpdate = e => {
    e.preventDefault()
    setLoading(true);

    const profile = {
        displayName: name,
        photoURL: photoURL
    }

    updateUserProfile(profile)
    .then(() => {
        setUser({...user, displayName: name, photoURL: photoURL})
        toast("Profile Updated successfully!")
    })
    .catch(error => toast.error(error.message))
    .finally(() => setLoading(false))

  }

  return (
    <div className="my-10 flex items-center justify-center flex-col">
        <div>
            <img className="" src={user?.photoURL} alt="" />
        </div>
        <div className="my-6">
            <form onSubmit={hanldeUpdate}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend text-xl">Update Profile</legend>

                <label className="label">Name</label>
                <input onChange={(e) => setName(e.target.value)} type="text" value={name}  className="input" placeholder="Name" />

                <label className="label">PhotoURL</label>
                <input onChange={(e) => setPhotoURL(e.target.value)} type="text" value={photoURL} className="input" placeholder="photoURL" />

                <button className="btn btn-neutral mt-4" disabled={loading}>
                    {
                        loading ? "Updating..." : "Update"
                    }
                </button>
                </fieldset>
            </form>
        </div>
    </div>
  );
};

export default UpdateProfile;
