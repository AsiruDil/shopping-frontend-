import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import api from "../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../components/loadingAnimation";
import ProductCard from "../components/productCard";
import ImageSlideShow from "../components/imageSlideShow";
import getFormattedPrice from "../utils/price-format";
import { useCart } from "../context/CartContext";
import ProductReviews from "../components/productReviews";

export default function ProductOverViewPage(){
    const { addToCart } = useCart();
    const parameters=useParams();
    const [product,setProduct]=useState(null);
    const [status,setStatus]=useState("loading")//loading,success,error
    const [reletedProduct,setReletedProduct]=useState([]);
    const  [isReletedProductAreLoading,setIsRelatedProductAreloading]=useState(true)

    useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}, [parameters.productId]);

    useEffect(()=>{
        api.get("/products/"+parameters.productId).then(
            (response)=>{
                setProduct(response.data)
                setStatus("success")
            }).catch((error)=>{
                    toast.error(error?.response?.data?.message || "An error occurred while fetching product details.")
                    setStatus("error")
            })
    },[]
)

    useEffect (()=>{
        if(isReletedProductAreLoading){
             api.get("/products/related").then((response)=>{
            setReletedProduct(response.data);
            setIsRelatedProductAreloading(false)
        }).catch((error)=>{
            toast.error(error?.response?.data?.message || "An error occurred while fetching products")
        })
        }
            },
            []
    )

    return (
        <div className="w-full min-h-screen bg-white font-sans text-secondary">
           {
            status=="loading" && <LoadingAnimation/>
           }

           {
            status =="error" && <div className="w-full h-screen flex flex-col items-center justify-center gap-4">
                    <h1 className="text-2xl font-bold">Failed to load product details.</h1>
                    <Link to="/" className="px-4 py-2 bg-accent text-white rounded">Back to Home</Link>
                </div>
           }

           {
            status =="success" &&
            <div className="w-full max-w-6xl mx-auto px-4 py-6">

                {/* Breadcrumb */}
                <div className="text-xs text-gray-500 mb-6 flex items-center gap-2">
                    <Link to="/" className="hover:text-accent">Home</Link>
                    <span>/</span>
                    <span className="text-accent">{product.name}</span>
                </div>

                {/* Product section */}
                <div className="w-full flex flex-col md:flex-row gap-10">

                    {/* Images */}
                    <div className="w-full md:w-1/2">
                        <ImageSlideShow images={product.images}/>
                    </div>

                    {/* Details */}
                    <div className="w-full md:w-1/2 flex flex-col">

                        <h1 className="font-heading text-4xl font-semibold text-secondary leading-tight">
                            {product.name}
                            {
                                product.altNames.map(
                                    (alterantiveName , index) => {
                                        return(
                                            <span key={index} className="text-gray-500 text-2xl"> | {alterantiveName}</span>
                                        )
                                    }
                                )
                            }
                        </h1>

                        <div className="flex items-center gap-3 mt-4 pb-4 border-b border-gray-200">
                            <p className="text-xl font-semibold text-secondary">{getFormattedPrice(product.price)}</p>
                            {
                                product.labelledPrice > product.price &&
                                <span className="text-lg text-gray-500 line-through">
                                    {getFormattedPrice(product.labelledPrice)}
                                </span>
                            }
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-gray-600">
                            {product.description}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3 mt-6">
                            <button
                                className="flex-1 min-w-[160px] h-12 bg-accent text-white text-sm font-semibold uppercase tracking-wide rounded-md cursor-pointer hover:opacity-90 transition-opacity duration-300"
                                onClick={
                                    ()=>{
                                        addToCart(product , 1)
                                        toast.success("Product added to cart")
                                    }
                                }>
                                Add to Cart
                            </button>

                            <Link
                                to="/checkout"
                                state={
                                    [
                                       {
                                            product : {
                                                productId : product.productId,
                                                name : product.name,
                                                image : product.images[0],
                                                labelledPrice : product.labelledPrice,
                                                price : product.price,
                                            },
                                            quantity : 1
                                        }
                                    ]
                                }
                                className="flex-1 min-w-[160px] h-12 bg-secondary text-white text-sm font-semibold uppercase tracking-wide rounded-md cursor-pointer hover:opacity-90 transition-opacity duration-300 flex justify-center items-center">
                                Buy Now
                            </Link>
                        </div>

                        {/* Info box */}
                        <div className="mt-6 bg-peach border border-accent/20 rounded-lg p-4 text-sm text-secondary">
                            Complimentary shipping &amp; 30-day returns
                        </div>
                    </div>
                </div>
                <ProductReviews productId={product.productId}/>

                {/* Related products */}
                <div className="w-full mt-12 pt-8 border-t border-gray-200">
                    <h2 className="font-heading text-2xl font-semibold text-secondary mb-5">You May Also Love</h2>

                    {
                        !isReletedProductAreLoading ?
                        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                            {
                                reletedProduct.map((p)=>{
                                    return (
                                        <div key={p.productId} className="w-full">
                                            <ProductCard product={p}/>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        : <LoadingAnimation/>
                    }
                </div>
            </div>
           }
        </div>
    )
}