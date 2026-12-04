import { useMemo, useState } from "react"
import uploadMedia from "../../utils/mediaUpload";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import toast from "react-hot-toast";
import { FiPlus, FiUploadCloud, FiImage } from "react-icons/fi";

const inputClass = "w-full rounded-lg border border-secondary/15 bg-primary/60 px-3 py-2.5 text-sm text-secondary outline-none placeholder:text-secondary/40 focus:border-accent focus:bg-white transition-colors";
const labelClass = "block mb-1.5 text-xs font-medium text-secondary/70";
const cardClass = "bg-white rounded-2xl border border-secondary/10 shadow-sm p-5 sm:p-6";
const cardTitle = "font-heading font-semibold text-lg text-secondary pb-3 mb-4 border-b border-secondary/10";

export default function AdminAddProductPage(){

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

    // Display-only helpers for the preview (no effect on saving)
    const previews = useMemo(() => Array.from(images).map((f) => URL.createObjectURL(f)), [images]);
    const discount = Number(labelledPrice) > Number(price) && Number(price) > 0
        ? Math.round((1 - Number(price) / Number(labelledPrice)) * 100)
        : 0;

    return(
        <div className="w-full h-full flex flex-col font-sans text-secondary">

            {/* Page header */}
            <div className="w-full flex items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="font-heading font-semibold text-xl">Add New Product</h2>
                    <p className="text-xs text-secondary/60">Fill in the details below to publish a product to your store</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                    {isSaving ? ("saving...") : (
                        <>
                            <FiPlus /> publish Product
                        </>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                {/* LEFT COLUMN */}
                <div className="lg:col-span-2 flex flex-col gap-6">

                    {/* Product Details */}
                    <div className={cardClass}>
                        <h3 className={cardTitle}>Product Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <label className={labelClass}>Product ID</label>
                                <input className={inputClass}
                                    value={productId}
                                    onChange={(e)=>{setProductId(e.target.value)}}
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={labelClass}>Name</label>
                                <input className={inputClass}
                                    value={name}
                                    onChange={(e)=>{setName(e.target.value)}}
                                />
                            </div>
                            <div className="sm:col-span-3">
                                <label className={labelClass}>Alternative Names (comma separated)</label>
                                <input className={inputClass}
                                    value={altNames}
                                    onChange={(e)=>{setAltNames(e.target.value)}}
                                />
                            </div>
                            <div className="sm:col-span-1">
                                <label className={labelClass}>Brand</label>
                                <input className={inputClass}
                                    value={brand}
                                    onChange={(e)=>{setBrand(e.target.value);}}
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={labelClass}>Model</label>
                                <input className={inputClass}
                                    value={model}
                                    onChange={(e)=>{setModel(e.target.value)}}
                                />
                            </div>
                            <div className="sm:col-span-3">
                                <label className={labelClass}>Description</label>
                                <textarea rows={4} className={inputClass + " resize-y"}
                                    value={description}
                                    onChange={(e)=>{setDescription(e.target.value)}}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Product Images */}
                    <div className={cardClass}>
                        <h3 className={cardTitle}>Product Images</h3>

                        <label className="flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-secondary/20 bg-primary/50 hover:border-accent/50 hover:bg-accent/5 transition-colors cursor-pointer py-8 px-4 text-center">
                            <span className="w-10 h-10 rounded-full bg-white border border-secondary/10 text-accent flex items-center justify-center text-lg">
                                <FiUploadCloud />
                            </span>
                            <span className="text-sm font-semibold">Drop product images here or click to browse</span>
                            <span className="text-xs text-secondary/60">
                                {images.length > 0 ? `${images.length} file(s) selected` : "PNG or JPG up to 5MB · Square 1:1 ratio recommended"}
                            </span>
                            <input type="file" multiple accept="image/*" className="hidden"
                                onChange={
                                    (e)=>{
                                        setImages(e.target.files)
                                    }
                                }
                            />
                        </label>

                        {previews.length > 0 && (
                            <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
                                {previews.map((src, index) => (
                                    <div key={src} className={`relative aspect-square rounded-xl overflow-hidden border ${index === 0 ? "border-accent" : "border-secondary/10"} bg-primary`}>
                                        <img src={src} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                                        {index === 0 && (
                                            <span className="absolute left-2 bottom-2 text-[10px] font-semibold bg-accent text-white px-2 py-0.5 rounded-full">
                                                Cover
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Pricing */}
                    <div className={cardClass}>
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-secondary/10">
                            <h3 className="font-heading font-semibold text-lg">Pricing &amp; Discount</h3>
                            {discount > 0 && (
                                <span className="text-xs font-semibold bg-accent text-white px-2.5 py-1 rounded-full">
                                    -{discount}%
                                </span>
                            )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Labelled Price (Rs.)</label>
                                <input className={inputClass}
                                    value={labelledPrice}
                                    onChange={(e)=>{setLabelledPrice(e.target.value)}}
                                />
                            </div>
                            <div>
                                <label className={labelClass}>Price (Rs.)</label>
                                <input className={inputClass}
                                    value={price}
                                    onChange={(e)=>{setPrice(e.target.value)}}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Inventory */}
                    <div className={cardClass}>
                        <h3 className={cardTitle}>Inventory</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass}>Stock Quantity</label>
                                <input className={inputClass}
                                    value={stock}
                                    onChange={(e)=>{setStock(e.target.value)}}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="flex flex-col gap-6 lg:sticky lg:top-0">

                    {/* Organization */}
                    <div className={cardClass}>
                        <h3 className={cardTitle}>Organization</h3>
                        <div className="flex flex-col gap-4">
                            <div>
                                <label className={labelClass}>Category</label>
                                <select
                                    value={category}
                                    onChange={
                                        (e)=>{
                                            setCategory(e.target.value);
                                        }
                                    } className={inputClass}>
                                    <option value="Laptop" >Electronics</option>
                                    <option value="Mobile">Fashion</option>
                                    <option value="Headphones">Home & Kitchen</option>
                                    <option value="Camera">Beauty & Care</option>
                                </select>
                            </div>
                            <div>
                                <label className={labelClass}>Availability</label>
                                <select
                                    value={isAvailable}
                                    onChange={
                                        (e)=>{
                                            setIsAvailable(e.target.value === "true");
                                        }
                                    } className={inputClass}>
                                    <option value={true} >Available</option>
                                    <option value={false}>Not Available</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Storefront Preview */}
                    <div className={cardClass}>
                        <h3 className={cardTitle}>Storefront Preview</h3>
                        <div className="rounded-xl border border-secondary/10 p-3">
                            <div className="relative aspect-square rounded-lg bg-primary overflow-hidden flex items-center justify-center">
                                {discount > 0 && (
                                    <span className="absolute left-2 top-2 z-10 text-[10px] font-semibold bg-accent text-white px-2 py-0.5 rounded-full">
                                        -{discount}%
                                    </span>
                                )}
                                {previews.length > 0 ? (
                                    <img src={previews[0]} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <FiImage className="text-4xl text-secondary/30" />
                                )}
                            </div>
                            <p className="mt-3 text-sm font-semibold truncate">{name || "Product name"}</p>
                            <p className="text-xs text-secondary/60 truncate">{brand || "Brand"}{model ? ` · ${model}` : ""}</p>
                            <div className="mt-3 pt-3 border-t border-secondary/10 flex items-baseline gap-2">
                                <span className="font-heading font-bold text-lg">Rs. {price || "0"}</span>
                                {discount > 0 && (
                                    <span className="text-xs text-secondary/50 line-through">Rs. {labelledPrice}</span>
                                )}
                            </div>
                            <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                isAvailable ? "bg-green-50 text-green-600" : "bg-accent/10 text-accent"
                            }`}>
                                {isAvailable ? "Available" : "Not Available"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}