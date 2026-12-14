import { useState } from "react";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdHome, MdEmail } from "react-icons/md";
import getFormattedPrice from "../utils/price-format";
import api from "../utils/api";

const statusStyles = {
	pending: "bg-amber-50 text-amber-700",
	processing: "bg-blue-50 text-blue-700",
	shipped: "bg-purple-50 text-purple-700",
	delivered: "bg-green-50 text-green-700",
};

export default function OrderDetailsModal(props) {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [notes, setNotes] = useState(props.order.notes);
	const [status, setStatus] = useState(props.order.status);
	const [isUpdating, setIsUpdating] = useState(false);

	const order = props.order;
	const refresh = props.refresh;

	async function updateOrder() {
		setIsUpdating(true);
		const token = localStorage.getItem("token");

		try {
			await api.put(
				"/orders/" + order.orderId,
				{ notes: notes, status: status },
				{ headers: { Authorization: `Bearer ${token}` } },
			);
			toast.success("Order updated successfully");
			refresh();
			setIsUpdating(false);
		} catch (error) {
			console.log(error);
			toast.error("Failed to update order");
			setIsUpdating(false);
		}
	}

	return (
		<>
			<button
				onClick={() => setIsModalOpen(true)}
				className="flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100 text-secondary hover:bg-accent hover:text-white transition-colors"
				title="View order"
			>
				<FaEye className="text-base" />
			</button>

			{isModalOpen && (
				<div className="w-screen h-screen fixed top-0 left-0 bg-secondary/40 backdrop-blur-sm flex justify-center items-center z-50 p-4 font-sans text-secondary">
					<div className="w-[800px] max-w-full max-h-[95vh] overflow-y-auto bg-primary rounded-2xl shadow-xl p-6 relative">
						<button
							className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-500 shadow-sm hover:bg-accent hover:text-white transition-colors"
							onClick={() => setIsModalOpen(false)}
						>
							✕
						</button>

						{/* Header */}
						<div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
							<div className="flex items-center gap-3 flex-wrap pr-10">
								<h2 className="font-heading text-xl font-bold text-secondary">
									Order Details
								</h2>
								<span
									className={
										"inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize " +
										(statusStyles[order.status] || "bg-gray-100 text-gray-600")
									}
								>
									{order.status}
								</span>
							</div>
							<p className="text-xs text-gray-500 mt-1">{order.orderId}</p>

							<div className="flex flex-wrap gap-x-8 gap-y-2 mt-4 text-sm text-gray-600">
								<span className="flex items-center gap-2">
									<MdEmail className="text-accent" />
									{order.email}
								</span>
								<span className="flex items-center gap-2">
									<FaPhoneAlt className="text-accent" />
									{order.phone}
								</span>
								<span>
									Order Date:{" "}
									<span className="font-semibold text-secondary">
										{new Date(order.date).toLocaleDateString()}
									</span>
								</span>
							</div>

							<div className="flex items-start gap-2 mt-3 text-sm text-gray-600">
								<MdHome className="text-accent text-lg mt-0.5 shrink-0" />
								<p>
									<span className="font-semibold text-secondary">
										{order.firstName} {order.lastName}
									</span>
									, {order.addressLineOne} {order.addressLineTwo}, {order.city},{" "}
									{order.state}, {order.postalCode}
								</p>
							</div>

							{order.notes && (
								<div className="flex gap-2 mt-3 text-sm">
									<span className="font-semibold text-secondary">
										Order Notes:
									</span>
									<span className="text-gray-600">{order.notes}</span>
								</div>
							)}
						</div>

						{/* Items */}
						<div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
							<p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3 px-1">
								Items
							</p>
							<div className="max-h-[250px] overflow-y-auto flex flex-col gap-3">
								{order.items.map((item, index) => (
									<div
										key={index}
										className="w-full flex justify-between items-center border border-gray-100 rounded-xl p-3"
									>
										<div className="flex items-center gap-4">
											<img
												className="w-[64px] h-[64px] object-cover rounded-xl bg-gray-100"
												src={item.product.image}
												alt={item.product.name}
											/>
											<div className="flex flex-col gap-1">
												<span className="font-semibold text-secondary">
													{item.product.name}
												</span>
												<span className="text-sm text-gray-500">
													Quantity: {item.quantity}
												</span>
												<span className="text-sm text-gray-500">
													Price: {getFormattedPrice(item.product.price)}
												</span>
											</div>
										</div>
										<div className="text-base font-bold text-secondary">
											{getFormattedPrice(item.product.price * item.quantity)}
										</div>
									</div>
								))}
							</div>
							<div className="flex justify-end items-center border-t border-gray-100 mt-3 pt-3 px-1">
								<span className="text-lg font-bold font-heading text-secondary">
									Total: {getFormattedPrice(order.total)}
								</span>
							</div>
						</div>

						{/* Edit */}
						<div className="bg-white rounded-2xl shadow-sm p-4 flex flex-wrap items-end gap-4">
							<div className="flex-1 min-w-[220px] flex flex-col">
								<label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
									Edit Notes
								</label>
								<textarea
									value={notes}
									rows={2}
									className="px-3 py-2 w-full bg-primary border border-gray-200 text-secondary rounded-lg text-sm focus:outline-none focus:border-accent"
									onChange={(e) => setNotes(e.target.value)}
								/>
							</div>
							<div className="flex flex-col">
								<label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
									Update Status
								</label>
								<select
									value={status}
									className="px-3 py-2 bg-primary border border-gray-200 text-secondary rounded-lg text-sm focus:outline-none focus:border-accent"
									onChange={(e) => setStatus(e.target.value)}
								>
									<option value="pending">Pending</option>
									<option value="processing">Processing</option>
									<option value="shipped">Shipped</option>
									<option value="delivered">Delivered</option>
								</select>
							</div>
							<button
								className="px-6 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-60"
								onClick={updateOrder}
								disabled={isUpdating}
							>
								{isUpdating ? "Wait.." : "Update"}
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}