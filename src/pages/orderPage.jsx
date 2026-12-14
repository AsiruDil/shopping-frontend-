import { useEffect, useState } from "react";
import axios from "axios";
import LoadingAnimation from "../components/loadingAnimation";
import getFormattedPrice from "../utils/price-format";
import CustomerOrderDetailsModal from "../components/customerOrderDetailsModal";

export default function OrderPage() {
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

	const thClass =
		"text-left px-5 py-3.5 text-[11px] font-semibold tracking-widest uppercase text-secondary/80";

	return (
		<div className="w-full flex flex-col gap-6">

			{/* Header card */}
			<div className="bg-white rounded-xl border border-black/5 p-5 md:p-6 flex items-center justify-between gap-4">
				<div>
					<h1 className="font-heading font-medium text-2xl md:text-3xl text-secondary">
						Order History
					</h1>
					<p className="mt-1 text-xs md:text-sm text-secondary/80">
						Track and review all your orders in one place.
					</p>
				</div>
				<div className="shrink-0 bg-white rounded-lg border border-black/5 px-4 py-2 text-center">
					<span className="block text-[10px] font-semibold tracking-widest uppercase text-secondary/60">
						Total Orders
					</span>
					<span className="block font-heading font-semibold text-xl text-accent">
						{totalOrders}
					</span>
				</div>
			</div>

			{isOrdersAreLoaded ? (
				<>
					{/* Orders table card */}
					<div className="bg-white rounded-xl border border-black/5 shadow-sm overflow-hidden">
						{orders.length > 0 ? (
							<div className="w-full overflow-x-auto">
								<table className="w-full min-w-[800px] text-sm text-secondary">
									<thead className="bg-peach/60">
										<tr>
											<th className={thClass}>Order ID</th>
											<th className={thClass}>Name</th>
											<th className={thClass}>Phone</th>
											<th className={thClass}>Date</th>
											<th className={thClass}>Total</th>
											<th className={thClass}>Status</th>
											<th className={thClass}>Actions</th>
										</tr>
									</thead>

									<tbody>
										{orders.map((item) => {
											return (
												<tr
													key={item.orderId}
													className="border-t border-secondary/10 hover:bg-peach/30 transition-colors duration-200"
												>
													<td className="px-5 py-4">
														<span className="inline-block rounded bg-primary px-3 py-1 text-xs font-medium text-secondary/80">
															{item.orderId}
														</span>
													</td>

													<td className="px-5 py-4 font-medium">
														{item.firstName} {item.lastName}
													</td>

													<td className="px-5 py-4 text-secondary/80">
														{item.phone}
													</td>

													<td className="px-5 py-4 text-secondary/80">
														{new Date(item.date).toLocaleDateString()}
													</td>

													<td className="px-5 py-4">
														<span className="font-semibold">
															{getFormattedPrice(item.total)}
														</span>
													</td>

													<td className="px-5 py-4">
														<span className="inline-block rounded-full bg-accent/10 text-accent px-3 py-1 text-[11px] font-semibold tracking-wider uppercase">
															{item.status}
														</span>
													</td>

													<td className="px-5 py-4">
														<CustomerOrderDetailsModal order={item} />
													</td>
												</tr>
											);
										})}
									</tbody>
								</table>
							</div>
						) : (
							<p className="text-center py-12 text-sm text-secondary/60">
								You have no orders yet.
							</p>
						)}
					</div>

					{/* Pagination */}
					<div className="w-full flex flex-wrap justify-end items-center gap-3">
						<button
							onClick={() => {
								if (currentPage > 1) {
									setCurrentPage(currentPage - 1);
									setIsOrdersAreLoaded(false);
								}
							}}
							className="cursor-pointer px-4 py-2 text-sm font-medium bg-white text-secondary border border-secondary/10 rounded-lg hover:bg-secondary/5 transition-colors duration-200"
						>
							Previous
						</button>
						<span className="text-sm text-secondary/70">
							Page {currentPage} of {totalPages}
						</span>
						<button
							onClick={() => {
                                if(currentPage<totalPages){
                                setCurrentPage(currentPage + 1);
								setIsOrdersAreLoaded(false);
                                }
								
							}}
							className="cursor-pointer px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
						>
							Next
						</button>
						<select
							value={pageSize}
							onChange={(e) => {
								setPageSize(parseInt(e.target.value));
								setIsOrdersAreLoaded(false);
							}}
							className="ml-2 px-3 py-2 text-sm bg-white text-secondary border border-secondary/10 rounded-lg outline-none focus:border-accent"
						>
							<option value={2}>2</option>
							<option value={5}>5</option>
							<option value={10}>10</option>
							<option value={20}>20</option>
							<option value={50}>50</option>
						</select>
					</div>
				</>
			) : (
				<LoadingAnimation />
			)}
		</div>
	);
}