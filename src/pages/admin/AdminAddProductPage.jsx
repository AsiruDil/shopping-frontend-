import { useState } from "react"
import uploadMedia from "../../utils/mediaUpload";
import { Await, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import toast from "react-hot-toast";
import { FiPlus } from "react-icons/fi";

export default function AdminAddProductPage(){
//     {
//   "productId": "PROD-012",
//   "name": "Minimalist Women's Sunglasses",
//   "altNames": ["Ladies Sunglasses", "Fashion Sunglasses"],
//   "price": 2800,
//   "labelledPrice": 3800,
//   "description": "Trendy minimalist sunglasses with UV-protective lenses and a lightweight frame.",
//   "images": ["/images/sunglasses-01.png", "/images/sunglasses-02.png"],
//   "brand": "Elegance",
//   "model": "Classic Shade",
//   "category": "Fashion Accessories",
//   "isAvailable": true,
//   "stock": 19
// }

const [productId,setProductId]=useState("");
const [name, setName] = useState("");
const [altNames, setAltNames] = useState("");
const [price, setPrice] = useState("");
const [labelledPrice, setLabelledPrice] = useState("");
const [description, setDescription] = useState("");
const [images, setImages] = useState([]);
const [brand, setBrand] = useState("");
const [model, setModel] = useState("");
const [category, setCategory] = useState("");
const [isAvailable, setIsAvailable] = useState(true);
const [stock, setStock] = useState(0);
const [isSaving, setIsSaving] = useState(false);
const navigate = useNavigate();

async function handleSave() {
    try{
        setIsSaving(true);
        const token = localStorage.getItem("token");
        if(token==null){
            toast.error("You must be logged in to perform this action.");
            window.location.href = "/login";
            return;
        }

         const mediaUploadPromises = []
         for(let i=0;i<images.length;i++){
            mediaUploadPromises.push(uploadMedia(images[i]));
         }

         const urls = await Promise.all(mediaUploadPromises);
         const altNamesArray = altNames.split(",")

          const productData = {
                productId : productId,
                name : name,
                altNames : altNamesArray,
                price : price,
                labelledPrice : labelledPrice,
                description : description,
                images : urls,
                brand : brand,
                model : model,
                category : category,
                isAvailable : isAvailable,
                stock : stock
            }

            await api.post("/products",productData,{
                headers:{
                    "Authorization":"Bearer "+token
                }
            })
             toast.success("Product added successfully!");
            //
            navigate("/admin/products");
    }catch(error){
            toast.error(error?.response?.data?.message || "Failed to add product. Please try again.")
    }
}
    
    return(
        <div className="w-full h-full flex flex-col ">
            <div className="w-full flex justify-end ">
            <div>
                <button onClick={handleSave}
                            to="/admin/addProducts"
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90"
                        >
                           {isSaving?
                           ("saving...")
                           :(
                           <>
                           <FiPlus /> publish Product
                           </>
                        )} 
             </button>
            </div>
             
            </div>
              <div className="w-full flex flex-wrap bg-white shadow-2xl p-5 mt-8 rounded-lg">
                
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Product ID</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={productId}
                        onChange={(e)=>{setProductId(e.target.value)}}
                    />
                </div>
                <div className="w-3/4   p-2">
                    <label className="block mb-2 font-semibold">Name</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={name}
                        onChange={(e)=>{setName(e.target.value)}}
                    />
                </div>
                <div className="w-full   p-2">
                    <label className="block mb-2 font-semibold">Alternative Names (comma separated)</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={altNames}
                        onChange={(e)=>{setAltNames(e.target.value)}}
                    />
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Price</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={price}
                        onChange={(e)=>{setPrice(e.target.value)}}
                    />
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Labelled Price</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={labelledPrice}
                        onChange={(e)=>{setLabelledPrice(e.target.value)}}
                    />
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Category</label>
                    <select
                    value={category}
                    onChange={
                        (e)=>{
                            setCategory(e.target.value);                            
                        }                        
                    } className="border border-gray-300 rounded-md p-2 w-full">
                        <option value="Laptop" >Electronics</option>
                        <option value="Mobile">Fashion</option>
                        <option value="Headphones">Home & Kitchen</option>
                        <option value="Camera">Beauty & Care</option>
                        
                        
                      
                    </select>
                </div>
                <div className="w-1/4   p-2">
                    {/* images */}
                    <label className="block mb-2 font-semibold">Images</label>
                    <input type="file" multiple className="border border-gray-300 rounded-md p-2 w-full"
                        onChange={
                            (e)=>{
                                setImages(e.target.files)
                            }
                        }
                    />
                </div>
                <div className="w-full   p-2">
                    <label className="block mb-2 font-semibold">Description</label>
                    <textarea className="border border-gray-300 rounded-md p-2 w-full"
                        value={description}
                        onChange={(e)=>{setDescription(e.target.value)}}
                    />
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Brand</label>
                    <input
                        value={brand}
                        onChange={
                            (e)=>{
                                setBrand(e.target.value);                            
                            }
                        } className="border border-gray-300 rounded-md p-2 w-full  ">
                    </input>
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Model</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={model}
                        onChange={(e)=>{setModel(e.target.value)}}
                    />
                </div>
                <div className="w-1/4   p-2">
                    <label className="block mb-2 font-semibold">Stock</label>
                    <input className="border border-gray-300 rounded-md p-2 w-full"
                        value={stock}
                        onChange={(e)=>{setStock(e.target.value)}}
                    />
                </div>
                {/* <div className="w-1/4   p-2 flex items-center">
                    <label className="block mb-2 font-semibold mr-4">Available</label>
                    <input type="checkbox" checked={isAvailable} onChange={(e)=>{setIsAvailable(e.target.checked)}} />
                </div> */}
                <div className="w-1/4   p-2 ">
                    <label className="block mb-2 font-semibold ">Availability</label>
                    <select
                        value={isAvailable}
                        onChange={
                            (e)=>{
                                setIsAvailable(e.target.value === "true");
                            }
                        } className="border border-gray-300 rounded-md p-2 w-full  ">
                        <option className="bg-green-600 text-white font-semibold" value={true} >Available</option>
                        <option className="bg-red-600 text-white font-semibold" value={false}>Not Available</option>
                    </select>
                </div>
            </div>
        </div>
    )
}