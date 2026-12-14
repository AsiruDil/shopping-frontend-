import { useEffect, useState } from "react";
import api from "../../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../../components/loadingAnimation";
import getFormattedPrice from "../../utils/price-format";

const statusStyles = {
	pending: "bg-amber-50 text-amber-700",
	processing: "bg-blue-50 text-blue-700",
	shipped: "bg-purple-50 text-purple-700",
	delivered: "bg-green-50 text-green-700",
};

export default function AdminOverviewPage() {
	const [data, setData] = useState(null);
	const [filter, setFilter] = useState("all");

	useEffect(() => {
		const token = localStorage.getItem("token");
		if (token == null) {
			toast.error("You must be logged in to perform this action.");
			window.location.href = "/login";
			return;
		}

		api
			.get("/orders/overview", {
				headers: { Authorization: "Bearer " + token },
			})
			.then((response) => setData(response.data))
			.catch((error) => {
				toast.error(
					error.response?.data?.message || "Failed to load overview",
				);
			});
	}, []);

	if (data == null) {
		return (
			<div className="w-full h-full bg-primary p-6">
				<LoadingAnimation />
			</div>
		);
	}

	const filteredOrders =
		filter === "all"
			? data.recentOrders
			: data.recentOrders.filter((o) => o.status?.toLowerCase() === filter);

	const cards = [
		{ label: "30-Day Revenue", value: getFormattedPrice(data.revenue), note: "Delivered orders only" },
		{ label: "All Orders", value: data.totalOrders, note: "Since launch" },
		{ label: "All Products", value: data.totalProducts, note: "In catalog" },
		{ label: "Active Users", value: data.activeUsers, note: "Not blocked", accent: true },
	];

	return (
		<div className="w-full h-full overflow-y-auto bg-primary p-6 font-sans text-secondary">
			{/* Stat cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
				{cards.map((c) => (
					<div key={c.label} className="bg-white rounded-2xl shadow-sm p-6">
						<p
							className={
								"text-xs font-semibold uppercase tracking-wide " +
								(c.accent ? "text-accent" : "text-gray-500")
							}
						>
							{c.label}
						</p>
						<p className="text-3xl font-bold font-heading text-secondary mt-2">
							{c.value}
						</p>
						<p className="text-xs text-gray-500 mt-2">{c.note}</p>
					</div>
				))}
			</div>

			{/* Recent orders */}
			<div className="bg-white rounded-2xl shadow-sm overflow-hidden">
				<div className="flex items-center justify-between px-6 py-5 flex-wrap gap-3">
					<h2 className="font-heading text-xl font-bold text-secondary">
						Recent Orders
					</h2>
					<div className="flex gap-2">
						{["all", "pending", "processing", "shipped", "delivered"].map(
							(f) => (
								<button
									key={f}
									onClick={() => setFilter(f)}
									className={
										"px-3 py-1 rounded-full text-xs font-semibold capitalize transition " +
										(filter === f
											? "bg-accent text-white"
											: "bg-gray-100 text-gray-600 hover:bg-gray-200")
									}
								>
									{f}
								</button>
							),
						)}
					</div>
				</div>

				<div className="w-full overflow-x-auto">
					<table className="w-full min-w-[700px] text-sm text-secondary">
						<thead>
							<tr className="border-y border-gray-200">
								{["Order", "Customer", "Items", "Status", "Date", "Total"].map(
									(h) => (
										<th
											key={h}
											className={
												"text-xs font-semibold uppercase tracking-wide text-gray-500 px-6 py-4 " +
												(h === "Total" ? "text-right" : "text-left")
											}
										>
											{h}
										</th>
									),
								)}
							</tr>
						</thead>
						<tbody>
							{filteredOrders.length === 0 && (
								<tr>
									<td
										colSpan={6}
										className="px-6 py-10 text-center text-gray-500"
									>
										No orders found
									</td>
								</tr>
							)}

							{filteredOrders.map((o) => (
								<tr
									key={o.orderId}
									className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
								>
									<td className="px-6 py-4 text-xs text-gray-500">
										{o.orderId}
									</td>
									<td className="px-6 py-4 font-semibold">
										{o.firstName} {o.lastName}
									</td>
									<td className="px-6 py-4 text-gray-500 max-w-[260px] truncate">
										{o.items
											.map(
												(i) =>
													i.product.name +
													(i.quantity > 1 ? " (x" + i.quantity + ")" : ""),
											)
											.join(", ")}
									</td>
									<td className="px-6 py-4">
										<span
											className={
												"inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize " +
												(statusStyles[o.status?.toLowerCase()] ||
													"bg-gray-100 text-gray-600")
											}
										>
											{o.status}
										</span>
									</td>
									<td className="px-6 py-4 text-gray-500">
										{new Date(o.date).toLocaleDateString()}
									</td>
									<td className="px-6 py-4 text-right font-bold">
										{getFormattedPrice(o.total)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}