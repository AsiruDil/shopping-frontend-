import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import api from "../utils/api";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";

export default function LoginPage(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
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

    function handleLogin(){
        api.post("/users/login",{
            email:email,
            password:password
        }).then((response)=>{
            localStorage.setItem("token",response.data.token);
            toast.success("Login Successful!");
            if(response.data.isAdmin){
                navigate("/admin")
            }else{
                navigate("/")
            }
        }).catch((error)=>{
            toast.error(error.response.data.message)
        });
    }

    const labelClass = "text-[11px] font-semibold tracking-widest uppercase text-secondary/80";
    const inputClass = "w-full h-11 px-3 rounded border border-secondary/15 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

    return(
        <div className="w-full flex flex-col">

            <h1 className="font-heading font-medium text-2xl text-secondary">Welcome Back</h1>
            <p className="mt-1 mb-5 text-xs md:text-sm text-secondary/80">
                Enter your details to access your Aurelia account.
            </p>

            <label htmlFor="email" className={`${labelClass} mb-1.5`}>Email Address</label>
            <input
                id="email"
                type="email"
                placeholder="you@example.com"
                onChange={(e)=>{ setEmail(e.target.value) }}
                value={email}
                className={inputClass}
            />

            <div className="flex items-center justify-between mt-4 mb-1.5">
                <label htmlFor="password" className={labelClass}>Password</label>
                <Link to="/login_register/foget-password" className="text-[11px] font-semibold text-accent hover:underline">
                    Forgot password?
                </Link>
            </div>
            <div className="relative">
                <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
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

        

            <button
                type="button"
                onClick={handleLogin}
                className="cursor-pointer mt-5 w-full h-11 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90 active:scale-[0.99]"
            >
                Sign In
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