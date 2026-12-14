import { useEffect, useState } from "react";
import api from "../../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../../components/loadingAnimation";
import UserModel from "../../components/userModel";

export default function AdminUserPage() {
	const [users, setUsers] = useState([]);
	const [isUserLoaded, setIsUserLoaded] = useState(false);
	const [pageSize, setPageSize] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalUsers, setTotalUsers] = useState(0);

	const blockedUsers = users.filter((u) => u.isBlocked === true).length;
	const unblockedUsers = users.filter((u) => u.isBlocked === false).length;

	useEffect(() => {
		if (!isUserLoaded) {
			const token = localStorage.getItem("token");
			if (token == null) {
				toast.error("You must be logged in to perform this action.");
				window.location.href = "/login";
				return;
			}

			api
				.get("/users/" + pageSize + "/" + currentPage, {
					headers: { Authorization: "Bearer " + token },
				})
				.then((response) => {
					setUsers(response.data.users);
					setTotalPages(response.data.totalPages);
					setTotalUsers(response.data.total);
					setIsUserLoaded(true);
				})
				.catch((error) => {
					toast.error(error.response?.data?.message || "Failed to load users");
				});
		}
	}, [isUserLoaded]);

	return (
		<div className="w-full h-full overflow-y-auto bg-primary p-6 font-sans text-secondary">
			{/* Stat cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">Total Users</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{totalUsers}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-accent">Blocked (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{blockedUsers}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">Unblocked (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{unblockedUsers}
					</p>
				</div>
			</div>

			{isUserLoaded ? (
				<>
					<div className="w-full overflow-x-auto rounded-2xl bg-white shadow-sm">
						<table className="w-full min-w-[800px] text-sm text-secondary">
							<thead>
								<tr className="border-b border-gray-200">
									{[
										"Email",
										"First Name",
										"Last Name",
										"Status",
										"Email Verified",
										"Actions",
									].map((h) => (
										<th
											key={h}
											className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500 px-6 py-5"
										>
											{h}
										</th>
									))}
								</tr>
							</thead>

							<tbody>
								{users.map((item) => (
									<tr
										key={item.email}
										className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-200"
									>
										<td className="px-6 py-5 font-semibold text-secondary">
											{item.email}
										</td>
										<td className="px-6 py-5 text-gray-500">
											{item.firstName}
										</td>
										<td className="px-6 py-5 text-gray-500">
											{item.lastName}
										</td>
										<td className="px-6 py-5">
											<span
												className={
													"inline-block rounded-full px-3 py-1 text-xs font-semibold " +
													(item.isBlocked
														? "bg-red-50 text-red-700"
														: "bg-green-50 text-green-700")
												}
											>
												{item.isBlocked ? "Blocked" : "Active"}
											</span>
										</td>
										<td className="px-6 py-5">
											<span
												className={
													"inline-block rounded-full px-3 py-1 text-xs font-semibold " +
													(item.isEmailVerified
														? "bg-green-50 text-green-700"
														: "bg-amber-50 text-amber-700")
												}
											>
												{item.isEmailVerified ? "Verified" : "Unverified"}
											</span>
										</td>
										<td className="px-6 py-5">
											<UserModel user={item} setLoaded={setIsUserLoaded} />
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					<div className="w-full flex justify-end items-center gap-4 mt-5">
						<select
							value={pageSize}
							onChange={(e) => {
								setPageSize(parseInt(e.target.value));
								setCurrentPage(1);
								setIsUserLoaded(false);
							}}
							className="px-3 py-2 bg-white border border-gray-200 text-secondary rounded-lg text-sm shadow-sm focus:outline-none"
						>
							{[5, 10, 20, 50].map((n) => (
								<option key={n} value={n}>
									{n} / page
								</option>
							))}
						</select>

						<button
							disabled={currentPage <= 1}
							onClick={() => {
								setCurrentPage(currentPage - 1);
								setIsUserLoaded(false);
							}}
							className="px-5 py-2 bg-white border border-gray-200 text-secondary font-semibold rounded-lg shadow-sm hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Previous
						</button>

						<span className="text-sm text-gray-500">
							Page {currentPage} of {totalPages}
						</span>

						<button
							disabled={currentPage >= totalPages}
							onClick={() => {
								setCurrentPage(currentPage + 1);
								setIsUserLoaded(false);
							}}
							className="px-5 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Next
						</button>
					</div>
				</>
			) : (
				<LoadingAnimation />
			)}
		</div>
	);
}