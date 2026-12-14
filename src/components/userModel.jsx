import { useState } from "react";
import { FiEye } from "react-icons/fi";
import api from "../utils/api";
import toast from "react-hot-toast";

export default function UserModel(props) {
	const users = props.user;
	const setLoaded = props.setLoaded;

	const [isModelOpen, setIsModalOpen] = useState(false);
	const [block, setBlock] = useState(users.isBlocked);
	const [isUpdating, setIsUpdating] = useState(false);

	async function handleUpdate() {
		const token = localStorage.getItem("token");
		if (token == null) {
			toast.error("You must be logged in to perform this action.");
			window.location.href = "/login";
			return;
		}

		setIsUpdating(true);
		try {
			const response = await api.put(
				"/users/updateState",
				{
					email: users.email,
					firstName: users.firstName,
					lastName: users.lastName,
					isBlocked: block,
				},
				{ headers: { Authorization: "Bearer " + token } },
			);
			toast.success(response.data?.message || "User updated");
			setIsModalOpen(false);
			setLoaded(false);
		} catch (error) {
			toast.error(error.response?.data?.message || "Failed to update user");
		} finally {
			setIsUpdating(false);
		}
	}

	return (
		<>
			<button
				onClick={() => {
					setBlock(users.isBlocked);
					setIsModalOpen(true);
				}}
				className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 text-secondary hover:bg-accent hover:text-white transition-colors"
				title="View user"
			>
				<FiEye className="text-base" />
			</button>

			{isModelOpen && (
				<div className="w-screen h-screen fixed top-0 left-0 z-50 flex justify-center items-center bg-secondary/40 backdrop-blur-sm p-4 font-sans text-secondary">
					<div className="w-[500px] max-w-full bg-primary rounded-2xl shadow-xl p-6 relative">
						<button
							className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-500 shadow-sm hover:bg-accent hover:text-white transition-colors"
							onClick={() => setIsModalOpen(false)}
						>
							✕
						</button>

						{/* Header */}
						<div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
							<h2 className="font-heading text-xl font-bold text-secondary pr-10">
								User Details
							</h2>
							<p className="text-sm text-gray-500 mt-1 break-all">
								{users.email}
							</p>

							<div className="grid grid-cols-2 gap-4 mt-4 text-sm">
								<div>
									<p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
										First Name
									</p>
									<p className="mt-1 font-semibold">{users.firstName}</p>
								</div>
								<div>
									<p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
										Last Name
									</p>
									<p className="mt-1 font-semibold">{users.lastName}</p>
								</div>
								<div>
									<p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
										Status
									</p>
									<span
										className={
											"inline-block mt-1 rounded-full px-3 py-1 text-xs font-semibold " +
											(users.isBlocked
												? "bg-red-50 text-red-700"
												: "bg-green-50 text-green-700")
										}
									>
										{users.isBlocked ? "Blocked" : "Active"}
									</span>
								</div>
								<div>
									<p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
										Email Verified
									</p>
									<span
										className={
											"inline-block mt-1 rounded-full px-3 py-1 text-xs font-semibold " +
											(users.isEmailVerified
												? "bg-green-50 text-green-700"
												: "bg-amber-50 text-amber-700")
										}
									>
										{users.isEmailVerified ? "Verified" : "Unverified"}
									</span>
								</div>
							</div>
						</div>

						{/* Edit */}
						<div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4">
							<div className="flex flex-col">
								<label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
									Account Access
								</label>
								<select
									value={String(block)}
									onChange={(e) => setBlock(e.target.value === "true")}
									className="px-3 py-2 bg-primary border border-gray-200 text-secondary rounded-lg text-sm focus:outline-none focus:border-accent"
								>
									<option value="false">Unblocked</option>
									<option value="true">Blocked</option>
								</select>
							</div>

							<div className="flex justify-end gap-3">
								<button
									className="px-5 py-2 bg-white border border-gray-200 text-secondary font-semibold rounded-lg shadow-sm hover:bg-gray-50 transition"
									onClick={() => setIsModalOpen(false)}
								>
									Cancel
								</button>
								<button
									className="px-6 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-60"
									onClick={handleUpdate}
									disabled={isUpdating}
								>
									{isUpdating ? "Wait.." : "Update"}
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}