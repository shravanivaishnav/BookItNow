import React from 'react';

const Login = () => {
  return (
    /* Verified full backdrop container setup tracking layout height perfectly */
    <div className='bg-backg w-full min-h-screen flex justify-center items-center px-4'>
        
      {/* 🛠️ STEP 1: Dynamic width controls (full width on phones, max container on laptop) */}
      <div className="login flex flex-col bg-amber-200 min-h-125 w-full max-w-md rounded-3xl p-6 md:p-8 justify-between shadow-xl">
        
        {/* Header Block Alignment */}
        <div className='flex flex-row justify-center items-center mt-6'>
          <h1 className='text-black font-bold text-3xl tracking-wide'>Log In</h1>
        </div>

        {/* 🛠️ STEP 2: Form element mapping matching structural flex columns */}
        <div className="form w-full my-auto mt-8">
          <form action="" className='flex flex-col gap-6 justify-center items-center w-full' onSubmit={(e) => e.preventDefault()}>
            
            {/* Email Input Field container wrapper */}
            <div className="w-full"> 
              <input 
                type="email" 
                placeholder='Enter valid Email ID' 
                className='bg-amber-200 w-full h-14 border rounded-full border-black px-6 text-black placeholder-gray-600 outline-none focus:border-purple-600 transition-colors text-sm' 
              />
            </div>

            {/* Password Input Field container wrapper */}
            <div className="w-full">
              <input 
                type="password" 
                placeholder='Enter Password' 
                className='bg-amber-200 w-full h-14 border rounded-full border-black px-6 text-black placeholder-gray-600 outline-none focus:border-purple-600 transition-colors text-sm' 
              />
            </div>

            {/* Action CTA Submission Button component */}
            <div className="w-full mt-2"> 
              <button className="h-14 w-full rounded-full bg-tahiti font-bold text-white text-base hover:opacity-90 active:scale-[0.99] transition-all shadow-md">
                Log In
              </button>
            </div>

            {/* Interactive Registration Redirection Slot */}
            <div className='text-black text-sm font-medium hover:underline cursor-pointer mt-2 transition-all'>
              Create Account?
            </div>
            
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;