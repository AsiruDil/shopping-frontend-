import { useState } from "react"
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import toast from "react-hot-toast";

export default function LoginPage(){

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const  navigate=useNavigate();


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
    return(
        <div className="w-full">
           <div className="flex flex-col">

            <h1 className="font-heading font-bold text-2xl text-secondary">Welcome Back</h1>
            <p className="mt-1 mb-5 text-sm text-secondary/70">
                Enter your details to access your Cartly account.
            </p>

            <label htmlFor="email" className="text-sm font-medium text-secondary mb-1.5">
                Email Address
            </label>
            <input
                id="email"
                type="email"
                placeholder="you@example.com"
                onChange={
                    (e)=>{
                        setEmail(e.target.value)
                    }
                } value={email}
                className="w-full h-11 px-3 rounded-lg border border-secondary/20 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />

            <label htmlFor="password" className="text-sm font-medium text-secondary mt-4 mb-1.5">
                Password
            </label>
            <input
                id="password"
                placeholder="Enter your password"
                onChange={(e)=>{
                    setPassword(e.target.value)
                }} value={password} type="password"
                className="w-full h-11 px-3 rounded-lg border border-secondary/20 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />

             <button
                type="button"
                onClick={handleLogin}
                className="cursor-pointer mt-6 w-full h-11 rounded-lg bg-accent text-white font-medium text-sm transition hover:bg-accent/90 active:scale-[0.99]"
             >
                Sign In
             </button>

           </div>
        </div>
    )
}