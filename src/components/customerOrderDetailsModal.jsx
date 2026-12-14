import { useState } from "react";
import { FaEye } from "react-icons/fa6";
import getFormattedPrice from "../utils/price-format";
import { FaPhoneAlt } from "react-icons/fa";
import { MdHome } from "react-icons/md";

export default function CustomerOrderDetailsModal(props){

    const [isModalOpen , setIsModalOpen] = useState(false)

    const order = props.order


    return(
        <>
            <FaEye className="text-xl text-accent cursor-pointer hover:opacity-70 transition-opacity"
                onClick={
                    ()=>{
                        setIsModalOpen(true)
                    }
                }
            />
            {
                isModalOpen&&
                <div className="w-screen h-screen fixed bg-secondary/40 top-0 left-0 flex justify-center items-center text-secondary z-[100] px-4">
                    <div className="w-full max-w-[800px] max-h-[90vh] bg-white flex flex-col rounded-xl overflow-hidden border border-black/5 shadow-lg relative">

                        {/* Header band */}
                        <div className="bg-primary/40 px-5 md:px-6 py-5 relative">
                            <button
                                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white text-secondary/70 text-sm cursor-pointer hover:text-accent transition-colors"
                                onClick={()=>setIsModalOpen(false)}
                            >
                                ✕
                            </button>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pr-10">
                                <span className="inline-block rounded bg-white px-3 py-1 text-xs font-semibold text-secondary/80">
                                    {order.orderId}
                                </span>
                                <span className="text-xs md:text-sm text-secondary/80 italic">{order.email}</span>
                                <span className="text-xs md:text-sm text-secondary flex items-center gap-2">
                                    <FaPhoneAlt className="text-accent" />{order.phone}
                                </span>
                            </div>

                            <div className="mt-3 flex items-start gap-2 text-xs md:text-sm text-secondary/80">
                                <MdHome className="text-accent text-lg shrink-0" />
                                <p>
                                    <span className="font-semibold text-secondary">{order.firstName} {order.lastName}</span>, {order.addressLineOne} {order.addressLineTwo} , {order.city} , {order.state} , {order.postalCode}
                                </p>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-3">
                                <span className="text-xs md:text-sm text-secondary/80">Order Date: {new Date(order.date).toLocaleDateString()}</span>
                                <span className="inline-block rounded-full bg-accent/10 text-accent px-3 py-1 text-[11px] font-semibold tracking-wider uppercase">
                                    {order.status}
                                </span>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs md:text-sm">
                                <p className="text-[11px] font-semibold tracking-widest uppercase text-secondary/80">Order Notes:</p>
                                <p className="text-secondary/80">{order.notes}</p>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="flex-1 min-h-[120px] overflow-y-auto p-4 md:p-6 flex flex-col gap-3">
                            {
                                order.items.map(
                                    (item , index)=>{
                                        return(
                                            <div key={index} className="w-full flex justify-between items-center gap-3 bg-primary rounded-lg border border-black/5 p-3">
                                                <div className="flex items-center gap-4 min-w-0">
                                                    <img className="w-[70px] h-[70px] md:w-[80px] md:h-[80px] shrink-0 object-cover rounded-lg bg-peach" src={item.product.image}/>
                                                    <div className="flex flex-col gap-1 min-w-0">
                                                        <span className="font-semibold text-sm md:text-base text-secondary truncate">{item.product.name}</span>
                                                        <span className="text-xs md:text-sm text-secondary/70">Quantity: {item.quantity}</span>
                                                        <span className="text-xs md:text-sm text-secondary/70">Price: {getFormattedPrice(item.product.price)}</span>
                                                    </div>
                                                </div>
                                                <div className="shrink-0 text-sm md:text-lg font-semibold text-secondary">
                                                    {getFormattedPrice(item.product.price * item.quantity)}
                                                </div>
                                            </div>
                                        )
                                    }
                                )
                            }
                        </div>

                        {/* Total */}
                        <div className="w-full flex justify-between items-center bg-primary/30 px-5 md:px-6 py-4 border-t border-black/5">
                            <span className="text-[11px] font-semibold tracking-widest uppercase text-secondary/80">Total</span>
                            <span className="font-heading font-semibold text-lg md:text-xl text-accent">{getFormattedPrice(order.total)}</span>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}