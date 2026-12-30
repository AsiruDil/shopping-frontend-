import { Link } from "react-router-dom";

const values = [
  { title: "Curated choices", text: "Fashion, home and lifestyle pieces picked with care, so you spend less time searching." },
  { title: "Conscious living", text: "We favour things that are useful, well made and worth keeping." },
  { title: "Easy shopping", text: "Search by name or by photo, and find what you need quickly." },
];

export default function OurStoryPage() {
  return (
    <div className="bg-white px-6 md:px-10 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-heading font-medium text-3xl md:text-5xl leading-tight">
              Curated finds for a beautiful life.
            </h1>
            <p className="mt-4 text-sm text-secondary/80 leading-relaxed">
              Aurelia Market brings electronics, fashion, kitchen, beauty and sports
              products together in one place. Our aim is simple: help you find things
              that make everyday life a little better.
            </p>
            <Link to="/search" className="mt-6 inline-block bg-accent text-white text-xs font-bold tracking-wider uppercase px-6 py-3 rounded">
              Browse products
            </Link>
          </div>
          <img src="/images/banner.jpeg" alt="Aurelia Market collection" className="w-full h-72 object-cover rounded-xl" />
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-10">
          {values.map((v) => (
            <div key={v.title} className="bg-peach rounded-xl p-5">
              <h2 className="font-heading font-medium text-lg">{v.title}</h2>
              <p className="mt-2 text-sm text-secondary/80">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}