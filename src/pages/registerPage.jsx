import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import api from "../utils/api";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";

export default function RegisterPage(){

    const [firstName,setFirstName]=useState("");
    const [lastName,setLastName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("");
    const [showPassword,setShowPassword]=useState(false);
    const navigate=useNavigate();

    const googlelogin=useGoogleLogin(
        {
            onSuccess:(response)=>{
                api.post("/users/google-login",{
                    token:response.access_token
                }).then((response)=>{
                    localStorage.setItem("token",response.data.token);
                    toast.success("Login successfull");
                    if(response.data.isAdmin){
                        navigate("/admin")
                    }else{
                        navigate("/")
                    }
                }).catch(()=>{
                    toast.error("Google login Faild");
                })

            },
            onError:()=>{
                toast.error("google login failed");
            }
        }
    )

    function handleRegister(){
        if(password!==confirmPassword){
            toast.error("Passwords do not match");
            return;
        }

        api.post("/users/",{
            firstName:firstName,
            lastName:lastName,
            email:email,
            password:password
        }).then(()=>{
            toast.success("Registration Successful! Please sign in.");
            navigate("/login_register/login");
        }).catch((error)=>{
            toast.error(error.response?.data?.message || "Registration failed");
        });
    }

    const labelClass = "text-[11px] font-semibold tracking-widest uppercase text-secondary/80";
    const inputClass = "w-full h-11 px-3 rounded border border-secondary/15 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

    return(
        <div className="w-full flex flex-col">

            <h1 className="font-heading font-medium text-2xl text-secondary">Create Account</h1>
            <p className="mt-1 mb-5 text-xs md:text-sm text-secondary/80">
                Join Aurelia Market and start shopping.
            </p>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col">
                    <label htmlFor="firstName" className={`${labelClass} mb-1.5`}>First Name</label>
                    <input
                        id="firstName"
                        type="text"
                        placeholder="Asiru"
                        onChange={(e)=>{ setFirstName(e.target.value) }}
                        value={firstName}
                        className={inputClass}
                    />
                </div>
                <div className="flex flex-col">
                    <label htmlFor="lastName" className={`${labelClass} mb-1.5`}>Last Name</label>
                    <input
                        id="lastName"
                        type="text"
                        placeholder="Dilshan"
                        onChange={(e)=>{ setLastName(e.target.value) }}
                        value={lastName}
                        className={inputClass}
                    />
                </div>
            </div>

            <label htmlFor="email" className={`${labelClass} mt-4 mb-1.5`}>Email Address</label>
            <input
                id="email"
                type="email"
                placeholder="you@example.com"
                onChange={(e)=>{ setEmail(e.target.value) }}
                value={email}
                className={inputClass}
            />

            <label htmlFor="password" className={`${labelClass} mt-4 mb-1.5`}>Password</label>
            <div className="relative">
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    onChange={(e)=>{ setPassword(e.target.value) }}
                    value={password}
                    className={`${inputClass} pr-10`}
                />
                <button
                    type="button"
                    onClick={()=>setShowPassword(!showPassword)}
                    aria-label="Show password"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary/50 hover:text-accent"
                >
                    {showPassword ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                </button>
            </div>

            <label htmlFor="confirmPassword" className={`${labelClass} mt-4 mb-1.5`}>Confirm Password</label>
            <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Repeat your password"
                onChange={(e)=>{ setConfirmPassword(e.target.value) }}
                value={confirmPassword}
                className={inputClass}
            />

            <button
                type="button"
                onClick={handleRegister}
                className="cursor-pointer mt-6 w-full h-11 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90 active:scale-[0.99]"
            >
                Create Account
            </button>

            <div className="flex items-center gap-3 my-5">
                <span className="flex-1 h-px bg-secondary/10"></span>
                <span className="text-[10px] tracking-widest uppercase text-secondary/50">Or continue with</span>
                <span className="flex-1 h-px bg-secondary/10"></span>
            </div>

            <button
                type="button"
                onClick={googlelogin}
                className="cursor-pointer w-full h-11 flex items-center justify-center gap-3 rounded border border-secondary/15 bg-white text-sm font-medium text-secondary shadow-sm transition hover:bg-secondary/5 hover:border-secondary/30 active:scale-[0.99]"
            >
                <FcGoogle size={20}/>
                Continue with Google
            </button>

        </div>
    )
}