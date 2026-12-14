import { useEffect, useState } from "react";
import axios from "axios";
import LoadingAnimation from "../../components/loadingAnimation";
import getFormattedPrice from "../../utils/price-format";
import OrderDetailsModal from "../../components/orderDetailModel";

const statusStyles = {
	pending: "bg-amber-50 text-amber-700",
	processing: "bg-blue-50 text-blue-700",
	shipped: "bg-purple-50 text-purple-700",
	delivered: "bg-green-50 text-green-700",
};

export default function AdminOrdersPage() {
	const [orders, setOrders] = useState([]);
	const [pageSize, setPageSize] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [totalOrders, setTotalOrders] = useState(0);
	const [isOrdersAreLoaded, setIsOrdersAreLoaded] = useState(false);

	useEffect(() => {
		if (!isOrdersAreLoaded) {
			const token = localStorage.getItem("token");

			axios
				.get(
					import.meta.env.VITE_API_URL +
						"/orders/" +
						pageSize +
						"/" +
						currentPage,
					{
						headers: {
							Authorization: "Bearer " + token,
						}, 
					},
				)
				.then((response) => {
					setOrders(response.data.orders);
					setTotalPages(response.data.totalPages);
					setTotalOrders(response.data.total);
					setIsOrdersAreLoaded(true);
				})
				.catch((error) => {
					console.log(error);
				});
		}
	}, [isOrdersAreLoaded]);

	const pendingCount = orders.filter((o) => o.status === "pending").length;
	const deliveredCount = orders.filter((o) => o.status === "delivered").length;

	return (
		<div className="w-full h-full overflow-y-auto bg-primary p-6 font-sans text-secondary">
			{/* Stat cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">Total Orders</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{totalOrders}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-accent">Pending (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{pendingCount}
					</p>
				</div>
				<div className="bg-white rounded-2xl shadow-sm p-6">
					<p className="text-sm text-gray-500">Delivered (this page)</p>
					<p className="text-3xl font-bold font-heading text-secondary mt-2">
						{deliveredCount}
					</p>
				</div>
			</div>

			{isOrdersAreLoaded ? (
				<>
					<div className="w-full overflow-x-auto rounded-2xl bg-white shadow-sm">
						<table className="w-full min-w-[1100px] text-sm text-secondary">
							<thead>
								<tr className="border-b border-gray-200">
									{[
										"Order ID",
										"Email",
										"First Name",
										"Last Name",
										"Phone",
										"Date",
										"Total",
										"Status",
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
								{orders.map((item) => (
									<tr
										key={item.orderId}
										className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-200"
									>
										<td className="px-6 py-5 text-xs text-gray-500">
											{item.orderId}
										</td>
										<td className="px-6 py-5 font-semibold text-secondary">
											{item.email}
										</td>
										<td className="px-6 py-5 text-gray-500">
											{item.firstName}
										</td>
										<td className="px-6 py-5 text-gray-500">
											{item.lastName}
										</td>
										<td className="px-6 py-5 text-gray-500">{item.phone}</td>
										<td className="px-6 py-5 text-gray-500">
											{new Date(item.date).toLocaleDateString()}
										</td>
										<td className="px-6 py-5 font-bold text-secondary">
											{getFormattedPrice(item.total)}
										</td>
										<td className="px-6 py-5">
											<span
												className={
													"inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize " +
													(statusStyles[item.status] ||
														"bg-gray-100 text-gray-600")
												}
											>
												{item.status}
											</span>
										</td>
										<td className="px-6 py-5">
											<OrderDetailsModal
												order={item}
												refresh={() => setIsOrdersAreLoaded(false)}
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
								setIsOrdersAreLoaded(false);
							}}
							className="px-3 py-2 bg-white border border-gray-200 text-secondary rounded-lg text-sm shadow-sm focus:outline-none"
						>
							{[2, 5, 10, 20, 50].map((n) => (
								<option key={n} value={n}>
									{n} / page
								</option>
							))}
						</select>

						<button
							disabled={currentPage <= 1}
							onClick={() => {
								setCurrentPage(currentPage - 1);
								setIsOrdersAreLoaded(false);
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
								setIsOrdersAreLoaded(false);
							}}
							className="px-5 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Next
						</button>
					</div>
				</>
			) : (
				<LoadingAnimation/>
			)}
		</div>
	);
}