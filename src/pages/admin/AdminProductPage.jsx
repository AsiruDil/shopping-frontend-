import { useEffect, useState } from "react";
import api from "../../utils/api";
import LoadingAnimation from "../../components/loadingAnimation";
import { BiEdit } from "react-icons/bi";
import { Link } from "react-router-dom";
import ProductDeleteModal from "../../components/productDeleteModal";
import { FiPlus } from "react-icons/fi";



export default function AdminProductPage(){

    const [products, setProducts] = useState([]);
    const [isProductsAreLoaded, setIsProductsAreLoaded] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    useEffect(
        ()=>{
            if(!isProductsAreLoaded){
                const token=localStorage.getItem("token");
                api.get("/products/all/"+currentPage,{
                    headers:{
                        "Authorization":"Bearer " + token
                    }
                }).then((response)=>{
                    setProducts(response.data.products);
                    setTotalPages(response.data.totalPages);
                    setTotalProducts(response.data.total);
                    setIsProductsAreLoaded(true);
                }).catch(()=>{
                    (error) => {
                        console.log(error);
                    }
                })
            }
        },
        [isProductsAreLoaded]
    )

    // Derived values for the stat cards (calculated from the current page)
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter((p) => p.stock <= 0).length;

    const th = "text-left text-xs font-semibold text-secondary/60 uppercase tracking-wide px-5 py-3.5 whitespace-nowrap";
    const td = "px-5 py-4 whitespace-nowrap";

    return(
       <div className="w-full h-full font-sans text-secondary">
        {/* <div className="w-full flex justify-end mb-5">
            <div>
                <Link
                            to="/admin/products"
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90"
                        >
                            <FiPlus /> Add Product
             </Link>
            </div>
             
        </div> */}
        {isProductsAreLoaded?(
            <>
            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-secondary/10 shadow-sm p-5">
                    <p className="text-xs font-medium text-secondary/60">Total Products</p>
                    <p className="mt-1 font-heading font-bold text-2xl">{totalProducts}</p>
                </div>
                <div className="bg-white rounded-xl border border-secondary/10 shadow-sm p-5">
                    <p className="text-xs font-medium text-accent">Low Stock (this page)</p>
                    <p className="mt-1 font-heading font-bold text-2xl">{lowStockCount}</p>
                </div>
                <div className="bg-white rounded-xl border border-secondary/10 shadow-sm p-5">
                    <p className="text-xs font-medium text-secondary/60">Out of Stock (this page)</p>
                    <p className="mt-1 font-heading font-bold text-2xl">{outOfStockCount}</p>
                </div>
            </div>
              <div className="w-full flex justify-end mb-5">
            <div>
                <Link
                            to="/admin/addProducts"
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90"
                        >
                            <FiPlus /> Add Product
             </Link>
            </div>
             
        </div>

            {/* Table card */}
            <div className="bg-white rounded-2xl border border-secondary/10 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                <table className="w-full min-w-[1200px] text-sm text-secondary">
                    <thead className="bg-primary border-b border-secondary/10">
                        <tr>
                            <th className={th}>Image</th>
                            <th className={th}>Product ID</th>
                            <th className={th}>Name</th>
                            <th className={th}>Price</th>
                            <th className={th}>Labelled Price</th>
                            <th className={th}>Brand</th>
                            <th className={th}>Model</th>
                            <th className={th}>Category</th>
                            <th className={th}>Availability</th>
                            <th className={th}>Stock</th>
                            <th className={th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item)=>{
                            return(
                                <tr key={item.productId} className="border-b border-secondary/10 last:border-b-0 hover:bg-primary/60 transition-colors">
                                    <td className={td}>
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="w-11 h-11 rounded-lg object-cover border border-secondary/10 bg-primary"
                                        />
                                    </td>
                                    <td className={td}>
                                        <span className="text-xs font-medium text-secondary/70">
                                            {item.productId}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="font-semibold">
                                            {item.name}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="font-semibold">
                                            Rs. {item.price}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="text-secondary/50 line-through">
                                            {item.labelledPrice}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="text-secondary/80">
                                            {item.brand || "-"}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="text-secondary/80">
                                            {item.model || "-"}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className="text-secondary/80">
                                            {item.category || "-"}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span
                                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                                item.isAvailable
                                                    ? "bg-green-50 text-green-600"
                                                    : "bg-accent/10 text-accent"
                                            }`}
                                        >
                                            {item.isAvailable ? "Available": "Unavailable"}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <span className={item.stock <= 10 ? "font-semibold text-accent" : "font-medium"}>
                                            {item.stock}
                                        </span>
                                    </td>
                                    <td className={td}>
                                        <div className="flex items-center gap-3 text-xl">
                                            <ProductDeleteModal
                                                product={item}
                                                refresh={() => {
                                                    setIsProductsAreLoaded(false);
                                                }}
                                            />
                                            <Link
                                                to="/admin/edit-product"
                                                state={item}
                                            >
                                                <BiEdit className="text-xl text-secondary/70 hover:text-accent cursor-pointer transition-colors" />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="w-full flex justify-end items-center gap-3 mt-4">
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
            </>
        ):(
            <LoadingAnimation/>
        )
        }
        </div>
    )
}