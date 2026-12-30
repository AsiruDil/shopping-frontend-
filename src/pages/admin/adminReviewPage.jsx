import { useEffect, useState } from "react";
import api from "../../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../../components/loadingAnimation";
import ReviewModel from "../../components/reviewModel";

export default function AdminReviewPage() {
	const [reviews, setReviews] = useState([]);
	const [isReviewLoaded, setIsReviewLoaded] = useState(false);
	const [pageSize, setPageSize] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalReviews, setTotalReviews] = useState(0);
	const [statusFilter, setStatusFilter] = useState("all");

	const goodReviews = reviews.filter(
		(r) => r.status?.toLowerCase() === "good",
	).length;
	const badReviews = reviews.filter(
		(r) => r.status?.toLowerCase() === "bad",
	).length;

	const filteredReviews =
		statusFilter === "all"
			? reviews
			: reviews.filter((r) => r.status?.toLowerCase() === statusFilter);

	useEffect(() => {
		if (!isReviewLoaded) {
			const token = localStorage.getItem("token");
			if (token == null) {
				toast.error("You must be logged in to perform this action.");
				window.location.href = "/login";
				return;
			}

			api
				.get("/reviews/" + pageSize + "/" + currentPage, {
					headers: { Authorization: "Bearer " + token },
				})
				.then((response) => {
					setReviews(response.data.reviews);
					setTotalPages(response.data.totalPages);
					setTotalReviews(response.data.total);
					setIsReviewLoaded(true);
				})
				.catch((error) => {
					toast.error(
						error.response?.data?.message || "Failed to load reviews",
					);
				});
		}
	}, [isReviewLoaded]);

	return (
		<div className="w-full h-full overflow-y-auto bg-primary p-6 font-sans text-secondary">
			{/* Stat cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">All Comments</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{totalReviews}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">Good Comments (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{goodReviews}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-accent">Bad Comments (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{badReviews}
					</p>
				</div>
			</div>

			{/* Filter */}
			<div className="w-full flex justify-end items-center gap-3 mb-4">
				<label className="text-sm text-gray-500">Status:</label>
				<select
					value={statusFilter}
					onChange={(e) => setStatusFilter(e.target.value)}
					className="px-3 py-2 bg-white border border-gray-200 text-secondary rounded-lg text-sm shadow-sm focus:outline-none"
				>
					<option value="all">All</option>
					<option value="good">Good</option>
					<option value="bad">Bad</option>
				</select>
			</div>

			{isReviewLoaded ? (
				<>
					<div className="w-full overflow-x-auto rounded-2xl bg-white shadow-sm">
						<table className="w-full min-w-[900px] text-sm text-secondary">
							<thead>
								<tr className="border-b border-gray-200">
									{[
										"Email",
										"Product ID",
										"Rating",
										"Message",
										"AI Prediction",
										"Date",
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
								{filteredReviews.length === 0 && (
									<tr>
										<td
											colSpan={7}
											className="px-6 py-10 text-center text-gray-500"
										>
											No reviews found
										</td>
									</tr>
								)}

								{filteredReviews.map((item) => (
									<tr
										key={item._id}
										className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-200"
									>
										<td className="px-6 py-5 font-semibold text-secondary">
											{item.email}
										</td>
										<td className="px-6 py-5 text-xs text-gray-500">
											{item.productId}
										</td>
										<td className="px-6 py-5 font-semibold text-secondary">
											★ {item.rating}
										</td>
										<td className="px-6 py-5 text-gray-500 max-w-[280px] truncate">
											{item.message}
										</td>
										<td className="px-6 py-5">
											<span
												className={
													"inline-block rounded-full px-3 py-1 text-xs font-semibold " +
													(item.status?.toLowerCase() === "bad"
														? "bg-red-50 text-red-700"
														: "bg-green-50 text-green-700")
												}
											>
												{item.status}
											</span>
										</td>
										<td className="px-6 py-5 text-gray-500">
											{new Date(item.createdAt).toLocaleDateString()}
										</td>
										<td className="px-6 py-5">
											<ReviewModel
												review={item}
												setLoaded={setIsReviewLoaded}
											/>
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
								setIsReviewLoaded(false);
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
								setIsReviewLoaded(false);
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
								setIsReviewLoaded(false);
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