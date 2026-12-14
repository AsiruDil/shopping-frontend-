import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../utils/api";

function Stars({ value }) {
	return (
		<span className="text-accent tracking-wide">
			{"★".repeat(value)}
			<span className="text-gray-300">{"★".repeat(5 - value)}</span>
		</span>
	);
}

export default function ProductReviews(props) {
	const productId = props.productId;

	const [reviews, setReviews] = useState([]);
	const [isLoaded, setIsLoaded] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [rating, setRating] = useState(5);
	const [message, setMessage] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		if (!isLoaded) {
			api
				.get("/reviews/product/" + productId)
				.then((response) => {
					setReviews(response.data);
					setIsLoaded(true);
				})
				.catch((error) => {
					toast.error(
						error?.response?.data?.message || "Failed to load reviews",
					);
				});
		}
	}, [isLoaded]);

	const average =
		reviews.length > 0
			? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
			: 0;

	async function handleSubmit() {
		const token = localStorage.getItem("token");
		if (token == null) {
			toast.error("Please login to write a review");
			return;
		}
		if (message.trim() === "") {
			toast.error("Please write your review");
			return;
		}

		setIsSubmitting(true);
		try {
			await api.post(
				"/reviews",
				{ productId: productId, rating: rating, message: message },
				{ headers: { Authorization: "Bearer " + token } },
			);
			toast.success("Review added");
			setMessage("");
			setRating(5);
			setIsModalOpen(false);
			setIsLoaded(false);
		} catch (error) {
			toast.error(error?.response?.data?.message || "Failed to add review");
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<div className="w-full mt-12 bg-gray-50 border border-gray-200 rounded-2xl p-6">
			<div className="flex items-center justify-between flex-wrap gap-3">
				<div>
					<h2 className="font-heading text-2xl font-semibold text-secondary">
						Customer Ratings &amp; Reviews
					</h2>
					<p className="text-sm text-gray-500 mt-1">
						{reviews.length > 0
							? average + " out of 5 based on " + reviews.length + " reviews"
							: "No reviews yet. Be the first to review!"}
					</p>
				</div>
				<button
					onClick={() => setIsModalOpen(true)}
					className="px-5 py-2 bg-white border border-gray-200 text-secondary text-sm font-semibold rounded-lg shadow-sm hover:bg-gray-100 transition"
				>
					Write a Review
				</button>
			</div>

			{reviews.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
					{reviews.map((r) => (
						<div
							key={r._id}
							className="bg-white border border-gray-200 rounded-xl p-4"
						>
							<div className="flex items-center justify-between">
								<p className="font-semibold text-secondary text-sm">{r.name}</p>
								<span className="text-xs text-gray-500">
									{new Date(r.createdAt).toLocaleDateString()}
								</span>
							</div>
							<div className="text-sm mt-1">
								<Stars value={r.rating} />
							</div>
							<p className="text-sm text-gray-600 mt-2 break-words">
								{r.message}
							</p>
						</div>
					))}
				</div>
			)}

			{isModalOpen && (
				<div className="fixed top-0 left-0 w-screen h-screen z-50 bg-secondary/40 backdrop-blur-sm flex justify-center items-center p-4">
					<div className="w-[450px] max-w-full bg-primary rounded-2xl shadow-xl p-6 relative">
						<button
							className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-500 shadow-sm hover:bg-accent hover:text-white transition-colors"
							onClick={() => setIsModalOpen(false)}
						>
							✕
						</button>

						<div className="bg-white rounded-2xl shadow-sm p-5">
							<h2 className="font-heading text-xl font-bold text-secondary pr-10">
								Write a Review
							</h2>

							<p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mt-4 mb-2">
								Your Rating
							</p>
							<div className="flex gap-1 text-3xl">
								{[1, 2, 3, 4, 5].map((n) => (
									<button
										key={n}
										onClick={() => setRating(n)}
										className={
											n <= rating ? "text-accent" : "text-gray-300"
										}
									>
										★
									</button>
								))}
							</div>

							<p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mt-4 mb-2">
								Your Review
							</p>
							<textarea
								value={message}
								rows={4}
								onChange={(e) => setMessage(e.target.value)}
								placeholder="Share your experience with this product..."
								className="w-full px-3 py-2 bg-primary border border-gray-200 text-secondary rounded-lg text-sm focus:outline-none focus:border-accent"
							/>
						</div>

						<div className="flex justify-end gap-3 mt-4">
							<button
								className="px-5 py-2 bg-white border border-gray-200 text-secondary font-semibold rounded-lg shadow-sm hover:bg-gray-50 transition"
								onClick={() => setIsModalOpen(false)}
							>
								Cancel
							</button>
							<button
								className="px-6 py-2 bg-accent text-white font-semibold rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-60"
								onClick={handleSubmit}
								disabled={isSubmitting}
							>
								{isSubmitting ? "Wait.." : "Submit"}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}