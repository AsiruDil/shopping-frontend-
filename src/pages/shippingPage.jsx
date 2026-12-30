const details = [
  { title: "Delivery", text: "Shipping is free on orders over Rs.5000. Any charge for smaller orders is shown at checkout." },
  { title: "Returns", text: "You can return items within 30 days. Keep them unused, with the original packaging." },
  { title: "Your orders", text: "Sign in and open My Account, then Order History, to see your orders." },
];

export default function ShippingPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="font-heading font-medium text-3xl mb-6">Shipping &amp; Returns</h1>
      <div className="flex flex-col gap-4">
        {details.map((d) => (
          <div key={d.title} className="bg-white rounded-xl border border-black/5 p-5">
            <h2 className="font-heading font-medium text-lg">{d.title}</h2>
            <p className="mt-2 text-sm text-secondary/80">{d.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}