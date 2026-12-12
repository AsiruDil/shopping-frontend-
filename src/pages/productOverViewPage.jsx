


// const location=useLocation();
//     const[productId,setProductId]=useState(location.state?.productId ||"");
//     const [name, setName] = useState(location.state?.name || "");
//     const [altNames, setAltNames] = useState(location.state?.altNames ? location.state.altNames.join(",") : "");
//     const [price, setPrice] = useState(location.state?.price || "");
//     const [labelledPrice, setLabelledPrice] = useState(location.state?.labelledPrice || "");
//     const [description, setDescription] = useState(location.state?.description || "");
//     const [images, setImages] = useState([]);
//     const [brand, setBrand] = useState(location.state?.brand || "");
//     const [model, setModel] = useState(location.state?.model || "");
//     const [category, setCategory] = useState(location.state?.category || "");
//     const [isAvailable, setIsAvailable] = useState(location.state?.isAvailable || false);
//     const [stock, setStock] = useState(location.state?.stock || 0);
//     const [isUpdating, setIsUpdating] = useState(false);

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import api from "../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../components/loadingAnimation";

export default function ProductOverViewPage(){

    const parameters=useParams();
    const [product,setProduct]=useState(null);
    const [status,setStatus]=useState("loading")//loading,success,error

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
    

    return (
        <div className="w-full h-full">
           {
            status=="loading" && <LoadingAnimation/>
           }
           {
            status =="error" && <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                    <h1 className="text-2xl font-bold">Failed to load product details.</h1>
                    <Link to="/" className="px-4 py-2 bg-accent text-white rounded">Back to Home</Link>
                </div>
           }
           {
            status =="success" &&  <div className="w-full h-full flex" >
                <div className=" w-[50%] h-[500px] bg-red-300 flex">
                    <div className="w-[25%] h-full bg-purple-300 flex flex-col gap-2 ">
                        <div className="ml-2 mt-2 w-[80%] h-[100px] bg-black"></div>
                        <div className="ml-2  w-[80%] h-[100px] bg-black"></div>
                        <div className="ml-2  w-[80%] h-[100px] bg-black"></div>
                    </div>
                     <div className="w-[75%] h-full  bg-yellow-200">

                     </div>
                </div>
               
                 <div className="w-[50%] h-[500px] bg-blue-300"></div>
            </div>
           }
        </div>
    )
}