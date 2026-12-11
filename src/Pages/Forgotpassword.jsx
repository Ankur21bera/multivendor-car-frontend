import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../Redux/Api/userApi';
import { ArrowLeft, ArrowRight, LoaderCircle, LockKeyhole, Mail } from 'lucide-react';

const Forgotpassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {loading = {}} = useSelector((state)=>state.user);
  const [email,setEmail] = useState("");
  const isLoading = loading.forgotPassword || loading.forgotPasswordUser || false;

    useEffect(()=>{
          window.scrollTo(0,0);
      },[])
  
  const handleSubmit = async(e) => {
    e.preventDefault();
    const emailValue = email.trim().toLowerCase();
    if(!emailValue){
      toast.error("Please Enter Your Email Address");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(emailValue)){
      toast.error("Please Enter Valid Email Address");
      return;
    }
    try {
      const response = await dispatch(forgotPassword({email:emailValue})).unwrap();
      if(response?.success === false){
        toast.error(response.message || "Unable To Send Otp");
        return;
      }
      toast.success(response?.message || "Otp Sent Successfully");
      navigate("/verify-otp",{state:{email:emailValue}});
    } catch (error) {
      toast.error(error?.message || "Something Went Wrong Please Try Again")
    }
  }
  return (
    <div className='w-full'>
     <div className='mx-auto w-full max-w-md'>
      <Link className='mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600' to="/login">
      <ArrowLeft size={17}/>
      Back To Login
      </Link>
      <div className='mb-7 flex w-16 h-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600'>
       <LockKeyhole size={30}/>
      </div>
      <div className='mb-8'>
       <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Account Recovery</p>
       <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Forgot Password?</h1>
       <p className="mt-3 text-sm leading-6 text-gray-500">Don't worry! Enter your registered email address.We'll send you a verification code to reset your password.</p>
      </div>
      <form className='space-y-6' onSubmit={handleSubmit}>
       <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">Email Address</label>
        <div className='relative'>
         <Mail size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter Your Registered Email Address' autoComplete='email' className='h-14 w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10' />
        </div>
       </div>
       <button className='flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer' type='submit' disabled={isLoading}>
       {isLoading ? (
         <>
         <LoaderCircle size={19} className='animate-spin'/>
         Sending Otp...
         </>
       ):(
        <>
        Send Verification Code
        <ArrowRight size={19}/>
        </>
       )}
       </button>
      </form>
     </div>
    </div>
  )
}

export default Forgotpassword
