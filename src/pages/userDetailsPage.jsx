import { useEffect, useState } from "react";
import LoadingAnimation from "../components/loadingAnimation";
import api from "../utils/api";
import uploadMedia from "../utils/mediaUpload";
import toast from "react-hot-toast";

export default function UserDetailsPage() {
	const [user, setUser] = useState(null);
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [imageFile, setImageFile] = useState(null);
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

	useEffect(() => {
		const token = localStorage.getItem("token");

		if (token) {
			api
				.get("/users/me", {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				})
				.then((response) => {
					console.log(response.data);
					setUser(response.data);
					setFirstName(response.data.firstName);
					setLastName(response.data.lastName);
				})
				.catch((error) => {
					console.log(error);
				});
		}
	}, []);

	async function updateProfile() {
        setIsUpdatingProfile(true)
		const token = localStorage.getItem("token");
		let image = user.image;
		try {
			

            const response = await api.put("/users/", {
                firstName: firstName,
                lastName: lastName,
                image: image}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

             localStorage.setItem("token", response.data.token)

            toast.success("Profile updated successfully")

            window.location.reload()
		} catch (error) {
			console.log(error);
			toast.error("Failed to upload image");
            setIsUpdatingProfile(false)
			return;
		}
	}


    	async function updatePhoto(file) {
    if (!file) return;
    setIsUpdatingProfile(true)
    const token = localStorage.getItem("token");
    try {
        const image = await uploadMedia(file);

        const response = await api.put("/users/", {
            firstName: user.firstName,
            lastName: user.lastName,
            image: image
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        localStorage.setItem("token", response.data.token)

        toast.success("Photo updated successfully")

        window.location.reload()
    } catch (error) {
        console.log(error);
        toast.error("Failed to upload image");
        setIsUpdatingProfile(false)
    }
}

    async function updatePassword(){
        setIsUpdatingPassword(true)
        if(password !== confirmPassword){
            toast.error("Passwords do not match")
            return;
        }
        const token = localStorage.getItem("token");
        try{
            await api.put("/users/password", {
                newPassword: password
            } , {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success("Password updated successfully")
            setPassword("")
            setConfirmPassword("")
            window.location = "/login_register/login"
        }catch(error){
            console.log(error)
            toast.error("Failed to update password")
            
        }        
        setIsUpdatingPassword(false)
    }

    const labelClass = "block text-[11px] font-semibold tracking-widest uppercase text-secondary/80 mb-1.5";
    const inputClass = "w-full h-11 px-3 rounded border border-secondary/15 bg-white text-sm text-secondary placeholder:text-secondary/40 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

	return (
		<div className="w-full">
			{user ? (
				<div className="w-full max-w-3xl flex flex-col gap-6">

                    {/* Header card */}
                    <div className="bg-white rounded-xl border border-black/5 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                        {user.image ? (
                            <img
                                src={user.image} referrerPolicy="no-referrer"
                                alt={user.firstName}
                                className="w-20 h-20 rounded-full object-cover bg-white border border-black/5"
                            />
                        ) : (
                            <div className="w-20 h-20 rounded-full bg-accent text-white flex items-center justify-center font-heading font-semibold text-2xl">
                                {user.firstName?.charAt(0)}
                            </div>
                        )}

                        <div className="flex-1 min-w-0">
                            <h1 className="font-heading font-medium text-2xl md:text-3xl text-secondary truncate">
                                {user.firstName} {user.lastName}
                            </h1>
                            <p className="mt-1 text-xs md:text-sm text-secondary/80 truncate">{user.email}</p>
                        </div>

                      <label className="cursor-pointer w-fit bg-white border border-secondary/15 text-secondary text-[10px] md:text-xs font-bold tracking-wider uppercase px-4 py-2.5 rounded hover:bg-secondary/5 transition-colors">
                        {isUpdatingProfile ? "Uploading..." : "Change Photo"}
                        <input
                            type="file"
                            accept="image/*"
                            disabled={isUpdatingProfile}
                            onChange={(e) => updatePhoto(e.target.files[0])}
                            className="hidden"
                        />
                    </label>
                    </div>

                    {/* Personal details card */}
					<div className="bg-white rounded-xl border border-black/5 shadow-sm p-5 md:p-6">
						<h2 className="font-heading font-medium text-xl md:text-2xl text-secondary mb-5">Personal Details</h2>

						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>First Name</label>
                                <input
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Last Name</label>
                                <input
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className={labelClass}>Email Address</label>
                            <input
                                value={user.email || ""}
                                readOnly
                                className={`${inputClass} bg-peach/60 text-secondary/70 cursor-not-allowed`}
                            />
                        </div>

                        {imageFile && (
                            <p className="mt-4 text-xs text-secondary/70">
                                New photo selected: <span className="font-semibold">{imageFile.name}</span>
                            </p>
                        )}

                        <div className="mt-6 pt-5 border-t border-secondary/10 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setFirstName(user.firstName);
                                    setLastName(user.lastName);
                                    setImageFile(null);
                                }}
                                className="cursor-pointer h-10 px-5 rounded border border-secondary/15 bg-white text-xs font-bold tracking-wider uppercase text-secondary hover:bg-secondary/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={updateProfile}
                                disabled={isUpdatingProfile}
                                className="cursor-pointer h-10 px-5 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90 disabled:opacity-60"
                            >
                                {isUpdatingProfile ? "Updating..." : "Save Changes"}
                            </button>
                        </div>
					</div>

                    {/* Change password card */}
					<div className="bg-white rounded-xl border border-black/5 shadow-sm p-5 md:p-6">
                        <h2 className="font-heading font-medium text-xl md:text-2xl text-secondary mb-5">Change Password</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>New Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-secondary/10 flex justify-end">
                            <button
                                onClick={updatePassword}
                                disabled={isUpdatingPassword}
                                className="cursor-pointer h-10 px-5 rounded bg-accent text-white text-xs font-bold tracking-wider uppercase transition hover:opacity-90 disabled:opacity-60"
                            >
                                {isUpdatingPassword ? "Updating..." : "Update Password"}
                            </button>
                        </div>
                    </div>

				</div>
			) : (
				<LoadingAnimation />
			)}
		</div>
	);
}