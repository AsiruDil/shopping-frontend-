import { useState } from "react"
import { TbTrash } from "react-icons/tb"
import api from "../utils/api"
import toast from "react-hot-toast"

export default function ProductDeleteModal(props){
        const [isModalOpen , setIsModalOpen] = useState(false)

        const product =props.product
        const refresh =props.refresh

        function handleDelete(){
            const token=localStorage.getItem("token")
            api.delete("/products/"+ product.productId,{
                headers:{
                    'Authorization':"Bearer " + token
                }
            }).then(
                 ()=>{
                            toast.success("Product deleted successfully")  
                            refresh()                                                             
                        }
            ).catch(
                        (error)=>{
                                toast.error("Failed to delete product")
                                console.log(error)
                        }
                    )
        }

        return(
           <>
           <TbTrash onClick={()=>{
            setIsModalOpen(true)
           }} className="cursor-pointer text-secondary/70 hover:text-accent transition-colors" />
           {
            isModalOpen&&
            <div className="w-screen h-screen fixed top-0 left-0 z-100 flex bg-secondary/40 justify-center items-center px-4">
                    <div className="w-full max-w-[460px] bg-white flex flex-col items-center text-center rounded-2xl border border-secondary/10 shadow-xl p-6 font-sans">
                        <span className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center text-2xl mb-4">
                            <TbTrash />
                        </span>
                        <h1 className="font-heading font-semibold text-lg text-secondary mb-1">Delete product?</h1>
                        <p className="text-sm text-secondary/70 mb-6">
                            Are you sure you want to delete product with id <span className="font-semibold text-secondary">{product.productId}</span>? 
                            <br/>This can't be undone.
                        </p>
                        <div className="flex gap-3 w-full">
                             <button className="flex-1 px-4 py-2.5 text-sm font-medium bg-white text-secondary border border-secondary/10 rounded-lg hover:bg-secondary/5 transition-colors"
                                onClick={
                                    ()=>{
                                        setIsModalOpen(false)
                                    }
                                }
                            >
                                Cancel
                            </button>
                            <button className="flex-1 px-4 py-2.5 text-sm font-medium bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
                                onClick={
                                    ()=>{
                                        handleDelete()
                                        setIsModalOpen(false)
                                    }
                                }
                            >
                                Delete
                            </button>
                        </div>
                    </div>
            </div>
           }
           </>
        )

}