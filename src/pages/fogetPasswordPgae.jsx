import { useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiEye, FiEyeOff } from "react-icons/fi";

export default function FogetPasswordPage() {

    const [isEmailSent, setIsEmailSent] = useState(false);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false); // UI only
    const navigate = useNavigate();

    function sendEmail(){

        api.post("/users/send-otp",{
            email : email
        }).then(()=>{
            setIsEmailSent(true);
            toast.success("OTP sent to your email!");
        }
        ).catch((error)=>{
            toast.error(error.response.data.message);
        });
    }

    async function resetPassword(){

        if(newPassword !== confirmPassword){
            toast.error("Passwords do not match!");
            return;
        }

        try{
            await api.post("/users/verify-otp",{
                email: email,
                otp: otp,
                newPassword: newPassword
            });
            toast.success("Password reset successfully!");
            navigate("/");            
        } catch (error) {
            toast.error(error?.response?.data?.message);
        }
    }

    const labelClass = "text-[11px] font-semibold tracking-widest uppercase text-secondary/80";
    const inputClass = "w-full h-11 px-3 rounded border border-secondary/15 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";
    const buttonClass = "cursor-pointer mt-5 w-full h-11 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90 active:scale-[0.99]";

    return (
        <div className="w-full flex flex-col">

            <h1 className="font-heading font-medium text-2xl text-secondary">
                {isEmailSent ? "Reset Password" : "Forgot Password"}
            </h1>
            <p className="mt-1 mb-5 text-xs md:text-sm text-secondary/80">
                {isEmailSent
                    ? `Enter the OTP sent to ${email} and set a new password.`
                    : "Enter your email and we'll send you an OTP to reset your password."}
            </p>

            {!isEmailSent ? (
                <>
                    <label htmlFor="email" className={`${labelClass} mb-1.5`}>Email Address</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                    />
                    <button type="button" onClick={sendEmail} className={buttonClass}>
                        Send OTP
                    </button>
                </>
            ) : (
                <>
                    <label htmlFor="otp" className={`${labelClass} mb-1.5`}>OTP</label>
                    <input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="Enter the OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className={inputClass}
                    />

                    <label htmlFor="newPassword" className={`${labelClass} mt-4 mb-1.5`}>New Password</label>
                    <div className="relative">
                        <input
                            id="newPassword"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className={`${inputClass} pr-10`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary/50 hover:text-accent"
                        >
                            {showPassword ? <FiEyeOff size={16}/> : <FiEye size={16}/>}
                        </button>
                    </div>

                    <label htmlFor="confirmPassword" className={`${labelClass} mt-4 mb-1.5`}>Confirm New Password</label>
                    <input
                        id="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Repeat your new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={inputClass}
                    />

                    <button type="button" onClick={resetPassword} className={buttonClass}>
                        Reset Password
                    </button>
                </>
            )}

            <Link
                to="/login_register/login"
                className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-accent hover:underline"
            >
                <FiArrowLeft size={13} /> Back to Sign In
            </Link>

        </div>
    );
}