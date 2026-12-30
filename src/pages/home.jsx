import { Link } from "react-router-dom";
import ProductCard from "../components/productCard";
import { useEffect, useState } from "react";
import api from "../utils/api";
import LoadingAnimation from "../components/loadingAnimation";

const categories = [

  { name: "Electronics", to: "/Electronics", img: "/images/electronics.jpeg" },
  { name: "Fashion", to: "/Fashion", img: "/images/fashion.jpeg" },
  { name: "Kitchen", to: "/Home-Kitchen", img: "/images/kitchen.jpeg" },
  { name: "Beauty", to: "/Beauty-care", img: "/images/beauty.jpeg" },
  { name: "Sports", to: "/Sports", img: "/images/sports.jpeg" },
];

const heroImages = [
  "/images/hero(1).jpeg",
  "/images/hero(2).jpeg",
  "/images/hero(3).jpeg",
];




function SectionHeader({ title, to }) {

  return (
    <div className="flex  items-center justify-between mb-4">
      <h2 className="font-heading font-medium text-lg md:text-2xl text-secondary">{title}</h2>
      <Link
        to={to}
        className="text-[9px] md:text-[11px] font-semibold tracking-widest uppercase text-accent"
      >
        
      </Link>
    </div>
  );
}

export default function Home() {
    
    const [flashDeals,setFlashDeals]=useState([]);
    const [bestSellers,setBestSellers]=useState([]);
    
    const [isFlashDealsProductsAreLoaderd,setIsFlashDealsProductsAreLoaderd]=useState(false);
    const[isBestSellersProductsAreLoaderd,setIsBestSellersProductsAreLoaderd]=useState(false);
   // const [currentHeroImage, setCurrentHeroImage] = useState(0);


    useEffect(()=>{
      if(!isBestSellersProductsAreLoaderd){
        api.get("/products/bestSelling").then((response)=>{
           
          setBestSellers(response.data);
          setIsBestSellersProductsAreLoaderd(true);
        }).catch((error)=>{
           console.log(error);
        })
      }
    },[isBestSellersProductsAreLoaderd]);

    useEffect(()=>{
      if(!isFlashDealsProductsAreLoaderd){
        api.get("/products/flashDeals").then((response)=>{
           
          setFlashDeals(response.data);
          setIsFlashDealsProductsAreLoaderd(true);
        }).catch((error)=>{
           console.log(error);
        })
      }
    },[isFlashDealsProductsAreLoaderd]);

// useEffect(() => {
//   const interval = setInterval(() => {
//     setCurrentHeroImage((prev) => 
//       (prev + 1) % heroImages.length
//     );
//   }, 5000);

//   return () => clearInterval(interval);
// }, []);

  return (
    <div className="w-full bg-white">
      {/* HERO */}
     
      <section className="grid grid-cols-[42%_58%] bg-[url('/images/hero(7).jpeg')] bg-cover bg-center min-h-[250px] md:min-h-[500px]">
        <div className="bg-peach/70 flex flex-col justify-center px-6 md:px-12">
          <h1 className="font-heading font-medium text-2xl sm:text-3xl md:text-5xl leading-tight text-secondary">
            Curated finds for <br /> a beautiful life.
          </h1>
          <p className="mt-3 text-[11px] md:text-sm text-secondary/80 max-w-xs">
            Thoughtfully chosen fashion, home, and lifestyle pieces to inspire every day.
          </p>
          <Link
            to="/Flash-Deals"
            className="mt-4 w-fit bg-accent text-white text-[10px] md:text-xs font-bold tracking-wider uppercase px-4 md:px-6 py-2.5 md:py-3 rounded"
          >
            Shop New In
          </Link>
        </div>
        {/* <img
          src="/images/hero(1).jpeg"
          alt="Curated home decor"
          className="w-full h-full object-cover"
        /> */}
      </section>

      {/* CATEGORY CIRCLES */}
      <section className="px-10 md:px-50 py-8">
        <div className="flex justify-between gap-3 overflow-x-auto no-scrollbar">
          {categories.map((c) => (
            <Link key={c.name} to={c.to} className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-14 h-14 md:w-24 md:h-24 rounded-full overflow-hidden bg-peach">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-[8px] md:text-[10px] font-semibold tracking-widest uppercase text-accent">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FLASH DEALS */}
     {
      isFlashDealsProductsAreLoaderd ? 
       <section className="px-6  md:px-10 pb-8">
        <SectionHeader title="Flash Deals" to="/Flash-Deals" />
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {flashDeals.map((p) => (
            <div key={p.productId || p.name} className="shrink-0 snap-start w-40 sm:w-48 md:w-56">
          
            <Link to={`/overview/${p.productId}`}><ProductCard product={p} /></Link>
          </div>
        ))}
        </div>
      </section>
      :<LoadingAnimation/>
     }

      {/* BEST-SELLING PRODUCTS */}
     {
      isBestSellersProductsAreLoaderd ?
       <section className="px-6 md:px-10 pb-8">
        <SectionHeader title="Best-selling Products" to="/Electronics" />
         <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {bestSellers.map((p) => (
            <div key={p.productId || p.name} className="shrink-0 snap-start w-40 sm:w-48 md:w-56">
             <Link to={`/overview/${p.productId}`}><ProductCard product={p} /></Link>
          </div>
        ))}
        </div>
      </section>
      :<LoadingAnimation/>
     }

      {/* PROMO BANNER */}
      <section className="px-6 md:px-10 pb-10">
        <div className="grid grid-cols-[45%_55%] rounded-xl overflow-hidden bg-[#E9DDD0]/60   border border-black/5">
          <div className="flex flex-col justify-center px-6 md:px-12 py-8">
            <h2 className="font-heading font-medium text-xl sm:text-2xl md:text-4xl leading-tight text-secondary">
              Treat yourself to <br /> something beautiful.
            </h2>
            <p className="mt-2 text-[10px] md:text-sm text-secondary/80">
              Curated style. Conscious living.
            </p>
            <Link
              to="/Fashion"
              className="mt-4 w-fit bg-accent text-white text-[10px] md:text-xs font-bold tracking-wider uppercase px-4 md:px-6 py-2.5 md:py-3 rounded"
            >
              Shop the Collection
            </Link>
          </div>
          <img
            src="/images/banner.jpeg"
            alt="Shop the collection"
            className="w-full h-full min-h-[160px] object-cover"
          />
        </div>
      </section>
    </div>
  );
}