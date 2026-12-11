import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../Redux/Api/userApi';
import { setCredentials } from '../Redux/Slice/Userslice';
import { ArrowRight, CarFront, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {loading} = useSelector((state)=>state.user);
  const isLoading = loading.loginUser || loading.login || false;
  const [showPassword,setShowPassword] = useState(false);
  const [formData,setFormData] = useState({email:"",password:""});
  const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData((prev)=>({...prev,[name]:value}))
  }

  const validateForm = () => {
    const {email,password} = formData;
    if(!email.trim() || !password){
      toast.error("Please Enter Email And Password");
      return false;
    }
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     if(!emailRegex.test(email)){
       toast.error("Please Enter Valid Email Address");
       return false;
     }
     return true;
  }

    useEffect(()=>{
          window.scrollTo(0,0);
      },[])

  const handleSubmit = async(e) => {
    e.preventDefault();
    if(!validateForm()) return;
    try {
      const response = await dispatch(loginUser({email:formData.email.trim().toLowerCase(),password:formData.password})).unwrap();
      if(response?.success === false){
        toast.error(response.message || "Login Failed");
        return;
      }
      if(!response?.token){
        toast.error("Login Response Did Not Contain A Token");
        return;
      }
      dispatch(setCredentials({token:response.token,user:response.user}))
      toast.success(response.message || "Login Successfull");
      navigate("/");
    } catch (error) {
      toast.error(error?.message || error || "Unable To Login Please Try Again")
    }
  }

  const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";
  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className='w-full'>
      <div className='mb-8'>
     <div className='mb-4 flex w-12 h-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
     <CarFront size={26}/>
     </div>
     <h2 className='text-3xl font-extrabold tracking-tight text-gray-900'>Welcome Back</h2>
     <p className="mt-2 text-sm leading-6 text-gray-500">Login to your account and continue your journey.</p>
     </div>
     <form className='space-y-7' onSubmit={handleSubmit}>
      <div>
        <label className={labelClass}>
          Email Address
        </label>
        <div className='relative'>
         <Mail size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type="email" name='email' value={formData.email} onChange={handleChange} placeholder='Please Enter Email Address' autoComplete='email' className={`${inputClass} pl-12`} />
        </div>
      </div>
      <div>
        <div className='mb-2 flex items-center justify-between'>
         <label className="text-sm font-semibold text-gray-700">Password</label>
         <Link className='text-xs font-semibold text-blue-600 transition hover:text-blue-700 cursor-pointer' to="/forgot-password">Forgot Password?</Link>
        </div>
        <div className='relative'>
         <LockKeyhole size={19} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type={showPassword ? "text":"password"} name='password' value={formData.password} onChange={handleChange} placeholder='Enter Your Password' autoComplete='current-password' className={`${inputClass} pl-12 pr-12`} />
         <button className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-blue-600 cursor-pointer' type='button' onClick={()=>setShowPassword(!showPassword)}>
          {showPassword? (
           <EyeOff size={19}/>
          ):( 
           <Eye size={19}/>
          )}
         </button>
        </div>
      </div>
       <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-600"/>
            <p className="text-xs leading-5 text-blue-800">
                        Your account is protected with secure authentication.
                        Never share your password with anyone.
            </p>
      </div>
      <button className='flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer' type='submit' disabled={isLoading}>
        {isLoading ? (
            <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Logging In...
            </>
            ) : (
              <>
              Login to Account
              <ArrowRight size={18} />
              </>
          )}
      </button>
     </form>
     <div className='mt-8 border-t border-gray-100 pt-6 text-center'>
      <p className='text-sm text-gray-500'>Don't have an account?{" "} <Link to="/register" className='font-bold text-blue-600 transition hover:text-blue-700 cursor-pointer'>Create Account</Link></p>
     </div>
    </div>
  )
}

export default Login
