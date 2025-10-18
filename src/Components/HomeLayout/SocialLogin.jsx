import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";

const SocialLogin = () => {
  return (
    <div>
      <h2 className="font-bold">Login With</h2>
      <div className="space-y-3">
        <button className="btn btn-secondary w-full btn-outline  ">
          <FcGoogle size={24} />
          Login with Google
        </button>
        <button className="btn btn-primary w-full btn-outline ">
          <FiGithub size={24} /> Login with Github
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
