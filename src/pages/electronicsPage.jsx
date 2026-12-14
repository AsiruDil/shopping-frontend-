
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import api from "../utils/api";
import ProductCard from "../components/productCard";
import { use } from "react";
import toast from "react-hot-toast";

export default function ElectronicsPage({searchOpen }) {

    const [searchParams] = useSearchParams();

    const search = searchParams.get("q") || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isProductsAreLoaded, setIsProductsAreLoaded] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const name="Electronics"

    useEffect(() => {

        if (!search.trim()) {
            setProducts([]);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {

            try {

                setLoading(true);

                const response = await api.get(
                    `products/search/${encodeURIComponent(search)}/${currentPage}`,
                    { signal: controller.signal }
                );

                setProducts(response.data.products);
                setTotalPages(response.data.totalPages);
                setTotalProducts(response.data.total);

            } catch (error) {

                if (error.code !== "ERR_CANCELED") {
                    console.log(error);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        }, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [search,currentPage]);

useEffect(() => {
  if (searchOpen) {
    return;
  }

  
    api.get("/products/category/"+currentPage+"/"+name)
    .then((response) => {
    setProducts(response.data.products);
    setTotalPages(response.data.totalPages);
    setTotalProducts(response.data.total);
   
    })
    .catch((error) => {
      toast.error(error.response?.data?.message);
    });
  

}, [searchOpen,currentPage]);

    return (

        <div className="max-w-8xl    mx-10 px-5 py-8">

            {/* <h1 className="text-2xl font-bold mb-2">
                Search Results
            </h1>

            <p className="text-gray-500 mb-6">
                Results for "{search}"
            </p> */}

            {loading ? (

                <p className="text-center py-10">
                    Loading products...
                </p>

            ) : products.length > 0 ? (

               <div className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">

                    {products.map((product) => (
                       <Link  key={product._id} to={`/overview/${product.productId}`}
                        
                       >
                       
                        <ProductCard
                        
                            product={product}
                        />
                        </Link>
                    ))}

                </div>

            ) : (

                <p className="text-center py-10 text-gray-500">
                    {search.trim()
                        ? "No products found."
                        : "Type something to search products."}
                </p>

            )}

             <div className="sticky bottom-0 w-full  flex justify-end items-center gap-3 mt-4">
                <button
                    onClick={() => {
                        if (currentPage > 1) {
                            setCurrentPage(currentPage - 1);
                            setIsProductsAreLoaded(false);
                        }
                    }}
                    className="px-4 py-2 text-sm font-medium bg-white text-secondary border border-secondary/10 rounded-lg hover:bg-secondary/5 transition-colors duration-200"
                >
                    Previous
                </button>
                <span className="text-sm text-secondary/70">Page {currentPage} of {totalPages}</span>
                <button
                    onClick={() => {
                        if(totalPages>currentPage){
                        setCurrentPage(currentPage + 1);
                        setIsProductsAreLoaded(false);
                        }
                        
                    }}
                   
                    className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:opacity-90 transition-opacity duration-200"
                >
                    Next
                </button>
            </div>

        </div>
    );
}
