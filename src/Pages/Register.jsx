import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../Redux/Api/userApi';
import { setCredentials } from '../Redux/Slice/Userslice';
import { ArrowRight, Camera, CheckCircle2, Eye, EyeOff, ImagePlus, LockKeyhole, Mail, MapPin, Phone, ShieldCheck, UserRound } from 'lucide-react';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {loading} = useSelector((state)=>state.user);
  const isLoading = loading.registerUser || loading.register || false;
  const [showPassword,setShowPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] = useState(false);
  const [preview,setPreview] = useState(null);
  const [formData,setFormData] = useState({name:"",email:"",password:"",confirmPassword:"",gender:"",mobile:"",street:"",city:"",district:"",state:"",pincode:"",image:null});
  useEffect(()=>{
    if(!formData.image){
      setPreview(null);
      return;
    }
    const imageUrl = URL.createObjectURL(formData.image);
    setPreview(imageUrl);
    return () => URL.revokeObjectURL(imageUrl);
  },[formData.image]);

   useEffect(()=>{
          window.scrollTo(0,0);
      },[])

  const handleChange = (e) => {
    const {name,value} = e.target;
    if(name === "mobile" || name === "pincode"){
      if(!/^\d*$/.test(value)) return;
    }
    setFormData((prev)=>({...prev,[name]:value}))
  }

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if(!file) return;
    if(!file.type.startsWith("image/")){
      toast.error("Please Select A Valid Image");
      e.target.value = "";
      return;
    }
    if(file.size > 5 * 1024 * 1024){
      toast.error("Image Size Must Be Less Than 5MB");
      e.target.value = "";
      return;
    }
    setFormData((prev)=>({...prev,image:file}));
  }

  const validateForm = () => {
    const {name,email,password,confirmPassword,gender,mobile,street,city,district,state,pincode,image} = formData;
    if(!name.trim() || !email.trim() || !password || !confirmPassword || !gender || !mobile || !street.trim() || !city.trim() || !district.trim() || !state.trim() || !pincode){
     toast.error("Please Fill All Required Fields");
     return false; 
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
      toast.error("Please Enter Valid Email Address");
      return false;
    }
    if(mobile.length !== 10){
      toast.error("Mobile Number Must Contain 10 Digits");
      return false;
    }
    if(pincode.length !== 6){
      toast.error("Pincode Must Contain 6 Digits");
      return false;
    }
    const passwordRegex =  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if(!passwordRegex.test(password)){
      toast.error("Password needs 8 characters, uppercase, lowercase, number and special character.");
      return false;
    }
    if(password !== confirmPassword){
      toast.error("Password And Confirm Password Is Not Match");
      return false;
    }
    if(!image){
      toast.error("Please Upload Your Profile Image");
      return false;
    }
    return true;
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    if(!validateForm()) return;
    const data = new FormData();
    data.append("name",formData.name.trim());
    data.append("email",formData.email.trim().toLowerCase());
    data.append("password",formData.password);
    data.append("gender",formData.gender);
    data.append("mobile",formData.mobile);
    data.append("address",JSON.stringify({street:formData.street.trim(),city:formData.city.trim(),district:formData.district.trim(),state:formData.state.trim(),pincode:formData.pincode}))
    data.append("image",formData.image);
    try {
      const response = await dispatch(registerUser(data)).unwrap();
      if(response?.success === false){
        toast.error(response.message || "Registration Failed");
        return;
      }
      if(!response?.token){
        toast.error("Registration response did not contain a token.");
        return;
      }
      dispatch(setCredentials({token:response.token,user:response.user}));
      toast.success(response.message || "Registration Successfull");
      navigate("/");
    } catch (error) {
      toast.error(error?.message || error || "Unable To Register Please Try Again");
    }
  }

  const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";
  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";
  return (
    <div className='w-full'>
    <div className='mb-7'>
     <div className='mb-4 inline-flex w-12 h-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
      <UserRound size={25}/>
     </div>
     <h2 className='text-3xl font-extrabold tracking-tight text-gray-900'>Create Account</h2>
     <p className='mt-2 text-sm leading-6 text-gray-500'>Join DriveNow and start your journey with us.</p>
    </div>
    <form onSubmit={handleSubmit} className='space-y-6'>
    <div>
      <label className={labelClass}>
          Profile Image <span className="text-red-500">*</span>
      </label>
      <div className='flex items-center gap-4 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4'>
       <div className='relative flex w-20 h-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white'>
        {preview ? (
         <img className='w-full h-full object-cover' src={preview} alt="" />
        ):(
         <Camera size={28} className='text-gray-400'/>
        )}
       </div>
       <div className='min-w-0 flex-1'>
        <label className='inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700' htmlFor="profileImage">
          <ImagePlus size={16}/> Upload Image
        </label>
        <input id="profileImage" type="file" accept="image/*" onChange={handleImageChange} className="hidden"/>
        <p className='mt-2 text-xs text-gray-500'>JPG, PNG or WEBP. Maximum 5MB.</p>
        {formData.image && (
          <p className='mt-1 truncate text-xs font-medium text-gray-600'>{formData.image.name}</p>
        )}
       </div>
       {preview && (
        <CheckCircle2 size={20} className='shrink-0 text-green-500'/>
       )}
      </div>
    </div>
    <div>
      <h3 className='mb-4 flex items-center gap-2 text-base font-bold text-gray-900'><UserRound size={18} className='text-blue-600'/>Personal Information</h3>
      <div className='space-y-4'>
       <div>
        <label className={labelClass}>
          Full Name<span className="text-red-500">*</span>
        </label>
        <div className="relative">
         <UserRound size={18} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder='Enter Your Full Name' className={`${inputClass} pl-11`} autoComplete='name' />
        </div>
       </div>
       <div>
        <label className={labelClass}>
          Email Address<span className="text-red-500">*</span>
        </label>
        <div className="relative">
         <Mail size={18} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder='Enter Your Email Address' className={`${inputClass} pl-11`} autoComplete='email'/>
        </div>
       </div>
       <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
        <div>
        <label className={labelClass}>
          Mobile Number<span className="text-red-500">*</span>
        </label>
        <div className="relative">
         <Phone size={18} className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'/>
         <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} maxLength={10} placeholder='Enter Your Mobile Number' className={`${inputClass} pl-11`} autoComplete='tel' />
        </div>
       </div>
         <div>
            <label className={labelClass}>Gender <span className="text-red-500">*</span></label>
          <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
          </select>
        </div>
       </div>
      </div>
    </div>
    <div>
                    <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-gray-900">
                        <MapPin size={18} className="text-blue-600" />
                        Address Information
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className={labelClass}>
                                Street Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="street"
                                value={formData.street}
                                onChange={handleChange}
                                placeholder="House no, street, area"
                                className={inputClass}
                                autoComplete="street-address"
                            />
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className={labelClass}>
                                    City <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Enter city"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    District <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="district"
                                    value={formData.district}
                                    onChange={handleChange}
                                    placeholder="Enter district"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    State <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    placeholder="Enter state"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    Pincode <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    maxLength={6}
                                    placeholder="6 digit pincode"
                                    className={inputClass}
                                    autoComplete="postal-code"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div>

                    <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-gray-900">
                        <LockKeyhole size={18} className="text-blue-600" />
                        Account Security
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className={labelClass}>
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a strong password"
                                    className={`${inputClass} pl-11 pr-12`}
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                            <p className="mt-2 text-xs leading-5 text-gray-400">
                                Minimum 8 characters with uppercase, lowercase,
                                number and special character.
                            </p>
                        </div>
                        <div>
                            <label className={labelClass}>
                                Confirm Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Confirm your password"
                                    className={`${inputClass} pl-11 pr-12`}
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
          <div className="flex items-start gap-3 rounded-xl bg-blue-50 p-4">

                    <ShieldCheck
                        size={20}
                        className="mt-0.5 shrink-0 text-blue-600"
                    />
                    <p className="text-xs leading-5 text-blue-800">
                        Your personal information is securely protected.
                        Create your account to enjoy a convenient car rental experience.
                    </p>
                </div>
      <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-xl bg-blue-600 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? (
                        <>
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Creating Account...
                        </>
                    ) : (
                        <>
                            Create My Account
                            <ArrowRight size={18} />
                        </>
                    )}
                </button>

    </form>
    <div className="mt-7 border-t border-gray-100 pt-6 text-center">

                <p className="text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-bold text-blue-600 cursor-pointer transition hover:text-blue-700"
                    >
                        Login Now
                    </Link>
                </p>
            </div>

    </div>
  )
}

export default Register