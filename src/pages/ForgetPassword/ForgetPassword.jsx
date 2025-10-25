import React, { useState, useEffect } from "react";

import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";

const ForgetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address!");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        setEmailSent(true);
        toast.success("Password reset email sent successfully!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const openGmail = () => {
    window.open("https://mail.google.com", "_blank");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      {!emailSent ? (
        <form
          onSubmit={handleResetPassword}
          className="card bg-base-200 p-8 rounded-xl shadow-md w-96"
        >
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Reset Password
          </h2>
          <input
            type="email"
            className="input input-bordered w-full mb-4"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn btn-neutral w-full">Send Reset Link</button>
        </form>
      ) : (
        <div className="card bg-base-200 p-8 rounded-xl shadow-md w-96 text-center">
          <h2 className="text-xl font-semibold mb-4">
            ✅ Reset email sent to {email}
          </h2>
          <p className="mb-4">
            Please check your inbox and follow the link to reset your password.
          </p>
          <button onClick={openGmail} className="btn btn-primary w-full mb-2">
            Open Gmail
          </button>
          <button onClick={() => navigate("/login")} className="btn btn-neutral w-full">
            Back to Login
          </button>
        </div>
      )}
    </div>
  );
};

export default ForgetPassword;
