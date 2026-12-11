import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { searchCars, viewAllCars } from '../Redux/api/userApi';
import toast from 'react-hot-toast';
import { ArrowRight, ArrowUpRight, Award, CalendarDays, CarFront, CheckCircle2, ChevronRight, CircleDollarSign, Clock3, Fuel, Gauge, Headphones, KeyRound, MapPin, Search, ShieldCheck, SlidersHorizontal, Sparkle, Sparkles, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const {loading = {}} = useSelector((state) => state.user || {});
  const [cars,setCars] = useState([]);
  const [searchValue,setSearchValue] = useState("");
  const [searchLoading,setSearchLoading] = useState(false);
 
  const fetchCars = async() => {
    try {
      const response = await dispatch(viewAllCars({page:1,limit:6})).unwrap();
      setCars(response?.cars || []);
    } catch (error) {
      toast.error(error?.message || "Unable To Load Cars")
    }
  }

   useEffect(() => {
        fetchCars();
    }, []);

      useEffect(()=>{
            window.scrollTo(0,0);
    },[])

    const handleSearch = async(e) => {
      e.preventDefault();
      if(!searchValue.trim()){
        toast.error("Please Enter A Car Name Or Location");
        return;
      }
      setSearchLoading(true);
      try {
        const response = await dispatch(searchCars({q:searchValue.trim(),page:1,limit:10})).unwrap();
        setCars(response?.cars || []);
        if(!response?.cars?.length){
          toast.error("No Cars Found Try Another Search");
        } else{
          toast.success("Cars Found Successfully")
        }
      } catch (error) {
        toast.error(error?.message || "Search Failed")
      } finally{
        setSearchLoading(false);
      }
    }

    const getCarImage = (car) => {
      const image = car?.image;
      if(typeof image === "string") return image;
      if(Array.isArray(image)){
        return image[0]?.url || image[0] || "";
      }
      return image?.url || image?.secure_url || "";
    }
    const formatPrice = (price) => {
      if(!price) return "0";
      return Number(price).toLocaleString("en-IN")
    }

    const categories = [
        {
            name: "SUV",
            description: "Spacious & powerful",
            icon: "🚙",
            color: "bg-orange-50",
        },
        {
            name: "SEDAN",
            description: "Comfortable journeys",
            icon: "🚘",
            color: "bg-blue-50",
        },
        {
            name: "HATCHBACK",
            description: "Smart city drives",
            icon: "🚗",
            color: "bg-purple-50",
        },
        {
            name: "LUXURY",
            description: "Travel in style",
            icon: "✨",
            color: "bg-amber-50",
        },
        {
            name: "ELECTRIC",
            description: "Drive the future",
            icon: "⚡",
            color: "bg-green-50",
        },
        {
            name: "SPORTS",
            description: "Feel the excitement",
            icon: "🏎️",
            color: "bg-red-50",
        },
    ];

    const benefits = [
        {
            icon: ShieldCheck,
            title: "Trusted & Verified",
            description:"Every listed vehicle comes from an approved and verified rental partner.",
        },
        {
            icon: CircleDollarSign,
            title: "Transparent Pricing",
            description:"Know what you pay with clear daily rental prices and no hidden surprises.",
        },
        {
            icon: Clock3,
            title: "Quick & Easy Booking",
            description:"Find your perfect car and complete your booking in just a few steps.",
        },
        {
            icon: Headphones,
            title: "Dedicated Support",
            description:"We're here to help you throughout your car rental journey.",
        },
    ];

    const steps = [
        {
            number: "01",
            icon: Search,
            title: "Find your car",
            description:"Explore a wide range of cars and choose the one that suits your journey.",
        },
        {
            number: "02",
            icon: CalendarDays,
            title: "Book your ride",
            description:"Select your dates and complete your booking securely.",
        },
        {
            number: "03",
            icon: KeyRound,
            title: "Enjoy the journey",
            description:"Get behind the wheel and make every moment memorable.",
        },
    ];

    useEffect(()=>{
        window.scrollTo(0,0);
    },[])

  return (
    <div className='overflow-hidden bg-white text-slate-900'>
     <section className='relative isolate overflow-hidden bg-[#07111f]'>
      <div className='absolute inset-0 -z-10'>
       <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[120px]" />
       <div className="absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px]" />
       <div className="absolute inset-0 opacity-[0.08]" style={{backgroundImage:"radial-gradient(#ffffff 1px, transparent 1px)",backgroundSize: "30px 30px",}}/>
      </div>
      <div className='mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:pb-32 lg:pt-28'> 
      <div className='relative z-10'>
       <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-md'>
         <Sparkles size={15} />
         Premium Car Rental Experience
       </div>
       <h1 className='max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl'>Your Journey.<span className='block bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text bg-transparent'>Your Freedom</span>Your Drive</h1>
       <p className='mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg'>Discover the perfect ride for every occasion. Book your favorite car with ease and experience the freedom of driving on your own terms.</p>
       <div className='mt-9 flex flex-wrap items-center gap-4'>
        <Link to="/cars" className='group inline-flex items-center-safe gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold'>Explore Cars <ArrowUpRight size={19} className='transition group-hover:translate-x-1 group-hover:-translate-y-1'/></Link>
        <div className='flex items-center gap-3 text-sm text-slate-300'>
         <div className='flex -space-x-2'>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#07111f] bg-blue-200 text-xs font-bold text-blue-900">A</div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#07111f] bg-indigo-200 text-xs font-bold text-indigo-900">R</div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#07111f] bg-cyan-200 text-xs font-bold text-cyan-900">S</div>
         </div>
         <span>Made For Every Journey</span>
        </div>
       </div>
       <div className='mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-7'>
        <div>
             <h3 className="text-2xl font-bold text-white">Easy</h3>
             <p className="mt-1 text-xs text-slate-400 sm:text-sm">Online booking</p>
        </div>
         <div>
            <h3 className="text-2xl font-bold text-white">Secure</h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">Payments & data</p>
        </div>
         <div>
          <h3 className="text-2xl font-bold text-white">Flexible</h3>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">Travel your way</p>
        </div>
       </div>
      </div>
      <div className='relative mx-auto w-full max-w-xl'>
        <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />
        <div className='relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-700/60 to-slate-900/80 p-3 shadow-2xl shadow-black/30'>
       <div className='relative overflow-hidden rounded-[1.5rem] bg-[#101f35]'>
        <img className='h-[300px] w-full object-cover sm:h-[420px]' src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85" alt="" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/90 via-transparent to-transparent" />
       <div className='absolute bottom-0 left-0 right-0 p-6 sm:p-8'>
        <div className='mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md'>
         <Sparkle size={13}/>
          Find your perfect ride
        </div>
         <h2 className="text-2xl font-bold text-white sm:text-3xl">Make Every Drive Special.</h2>
         <p className="mt-2 text-sm text-slate-300">The right car makes all the difference.</p>
        </div>  
       </div>
        </div>
        <div className='absolute -left-5 top-10 hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl backdrop-blur-xl sm:flex'>
         <div className='flex w-11 h-11 items-center justify-center rounded-xl bg-blue-500 text-white'>
          <ShieldCheck size={13}/>
         </div>
         <div>
           <p className="text-sm font-bold text-white">Verified Partners</p>
           <p className="text-xs text-slate-300">Drive with confidence</p>
         </div>
        </div>
        <div className='absolute -bottom-6 -right-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl backdrop-blur-xl sm:flex'>
         <div className='flex w-11 h-11 items-center justify-center rounded-xl bg-amber-400 text-slate-900'>
          <Star size={22} fill="currentColor" />
         </div>
         <div>
          <p className="text-sm font-bold text-white">Your Next Adventure</p>
          <p className="text-xs text-slate-300">Starts right here</p>
        </div>
        </div>
      </div>
      </div>
     </section>
     <section className='relative z-20 mx-auto -mt-12 max-w-6xl px-5 sm:px-8'>
      <form className='rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-900/10 sm:p-6' onSubmit={handleSearch}>
       <div className='mb-5 flex items-center justify-between gap-3'>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Find your perfect car</h2>
          <p className="mt-1 text-sm text-slate-500">Search by car name, brand or location</p>
        </div>
        <div className='hidden w-11 h-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex'>
         <SlidersHorizontal size={21}/>
        </div>
       </div>
       <div className='flex flex-col gap-3 sm:flex-row'>
        <div className='relative flex-1'>
         <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
          <input type="text" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="Try BMW, SUV, Delhi..." className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"/>
        </div>
        <button className='flex h-14 items-center justify-center gap-3 rounded-xl bg-blue-600 px-8 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer' type='submit' disabled={searchLoading}>
            {searchLoading ? "Searching..." : "Search Cars"}
            <ArrowRight size={19} />
        </button>
       </div>
      </form>
     </section>
     <section className='mx-auto max-w-7xl px-5 py-24 sm:px-8'>
      <div className='mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end'>
       <div>
        <div className='mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-600'>
           <span className="h-1.5 w-7 rounded-full bg-blue-600" />
            Explore our collection
        </div>
         <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Find Your Perfect Ride</h2>
         <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">Choose from our available collection and find the perfect car for your next adventure.</p>
       </div>
       <Link className='inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-3' to="/cars">
        View All Cars
        <ArrowRight size={18}/>
       </Link>
      </div>
         {loading.viewAllCars && cars.length === 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-[390px] animate-pulse rounded-2xl bg-slate-100"
                            />
                        ))}
                    </div>
                ) : cars.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {cars.slice(0, 6).map((car) => (
                            <article
                                key={car._id}
                                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10"
                            >
                                <div className="relative h-56 overflow-hidden bg-slate-100">
                                    {getCarImage(car) ? (
                                        <img
                                            src={getCarImage(car)}
                                            alt={`${car.brand || ""} ${car.model || "Car"}`}
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-slate-100 text-slate-400">
                                            <CarFront size={65} strokeWidth={1.2} />
                                        </div>
                                    )}
                                    <div className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 backdrop-blur">
                                        {car.category || "Premium Car"}
                                    </div>
                                    <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-slate-800 shadow">
                                        <Star
                                            size={14}
                                            className="fill-amber-400 text-amber-400"
                                        />
                                        {car.rating || car.averageRating || "New"}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900">
                                                {car.brand} {car.model}
                                            </h3>
                                            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                                                <MapPin size={15} className="text-blue-500" />
                                                {car.location || "Location available on booking"}
                                            </p>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <p className="text-lg font-extrabold text-blue-600">
                                                ₹{formatPrice(car.pricePerDay)}
                                            </p>
                                            <p className="text-xs text-slate-400">per day</p>
                                        </div>
                                    </div>
                                    <div className="my-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4">
                                        <div className="flex flex-col items-center gap-1.5 text-center">
                                            <Fuel size={17} className="text-slate-500" />
                                            <span className="text-xs font-medium text-slate-600">
                                                {car.fuel_type || "Fuel"}
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1.5 border-x border-slate-100 text-center">
                                            <Users size={17} className="text-slate-500" />
                                            <span className="text-xs font-medium text-slate-600">
                                                {car.seating_capacity || car.seats || "—"} Seats
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center gap-1.5 text-center">
                                            <Gauge size={17} className="text-slate-500" />
                                            <span className="text-xs font-medium text-slate-600">
                                                {car.transmission || "Transmission"}
                                            </span>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/cars/${car._id}`}
                                        className="flex h-12 items-center justify-center gap-2 rounded-xl border border-blue-600 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                    >
                                        View Details
                                        <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                            <CarFront size={32} />
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-slate-900">
                            No Cars Available
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                            We couldn't find any cars right now. Please
                            check again later or explore all available cars.
                        </p>
                        <Link
                            to="/cars"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Explore Cars
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                )}
     </section>
     <section className="bg-slate-50 py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
                            Explore by category
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            A Car for Every Occasion
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                            From everyday city drives to unforgettable
                            weekend getaways, find a car that matches your style.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                to={`/cars?category=${category.name}`}
                                className="group rounded-2xl border border-slate-100 bg-white p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                            >
                                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} text-3xl transition group-hover:scale-110`}>
                                    {category.icon}
                                </div>
                                <h3 className="mt-4 text-sm font-bold text-slate-900">
                                    {category.name}
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    {category.description}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
                <div className="grid items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
                        <div className="relative overflow-hidden rounded-[2rem] bg-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
                                alt="Luxury sports car"
                                className="h-[380px] w-full object-cover sm:h-[500px]"
                            />
                            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                                        <Award size={25} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            Your Journey Matters
                                        </h3>
                                        <p className="mt-1 text-sm text-slate-500">
                                            Comfort, convenience and confidence.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
                            Why DriveNow?
                        </span>
                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                            More Than Just a Car Rental.
                            <span className="block text-blue-600">
                                It's Your Freedom.
                            </span>
                        </h2>
                        <p className="mt-5 text-base leading-8 text-slate-500">
                            We make finding and renting your next car
                            simple. Explore vehicles, compare your options
                            and book with confidence.
                        </p>
                        <div className="mt-9 space-y-7">
                            {benefits.map((benefit) => {
                                const Icon = benefit.icon;
                                return (
                                    <div
                                        key={benefit.title}
                                        className="flex gap-4"
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                            <Icon size={23} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">
                                                {benefit.title}
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                                {benefit.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
       <section className="bg-[#07111f] py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-400">
                            Simple process
                        </span>
                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Get on the Road in 3 Easy Steps
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                            Booking your next ride doesn't have to be complicated.
                            Here's how easy it is with DriveNow.
                        </p>
                    </div>
                    <div className="grid gap-7 md:grid-cols-3">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={step.number}
                                    className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition hover:-translate-y-2 hover:border-blue-500/50 hover:bg-white/[0.07]"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                                            <Icon size={26} />
                                        </div>
                                        <span className="text-4xl font-black text-white/10">
                                            {step.number}
                                        </span>
                                    </div>
                                    <h3 className="mt-7 text-xl font-bold text-white">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {step.description}
                                    </p>
                                    {index !== 2 && (
                                        <div className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#101d30] text-blue-400 md:flex">
                                            <ChevronRight size={18} />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>     
        <section className="px-5 py-24 sm:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-7 py-16 text-center shadow-2xl shadow-blue-600/20 sm:px-12 sm:py-20">
                    <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/10" />
                    <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border-[45px] border-white/10" />
                    <div className="relative z-10 mx-auto max-w-2xl">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                            <CarFront size={29} />
                        </div>
                        <h2 className="mt-7 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                            Ready for Your Next Adventure?
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
                            Your perfect car is waiting. Explore our collection
                            and make your next journey unforgettable.
                        </p>
                        <Link
                            to="/cars"
                            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
                        >
                            Browse All Cars
                            <ArrowRight size={19} />
                        </Link>
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-blue-100 sm:gap-8">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={15} />
                                Easy Booking
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={15} />
                                Verified Cars
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={15} />
                                Secure Payments
                            </span>
                        </div>
                    </div>
                </div>
            </section>    
    </div>
  )
}

export default Home


