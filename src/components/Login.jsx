import Lottie from 'lottie-react';
import React from 'react';
import lottieAnimation from '../assets/lottie.json'

const Login = () => {
    return (
        <div className='max-w-[1320px] mx-auto border-4'>
            <div className='flex flex-col md:flex-row justify-evenly items-center' >




            <div className='w-2/4'>
                <Lottie className='min-w-80' animationData={lottieAnimation}></Lottie>
            </div>







           <div>
            <div className=" flex flex-col mb-4">
                <div>
                    <h2>Login Now</h2>
                </div>
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input type="email"  placeholder="email" className="input lg:w-96 input-bordered" required />
        </div>
          <div className="form-control flex flex-col">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input type="password" placeholder="password" className="input input-bordered lg:w-96" required />
          <label className="label">
            <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
          </label>
        </div>
           </div>
        </div>
        </div>
    );
};

export default Login;