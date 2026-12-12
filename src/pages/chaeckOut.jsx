import { useState } from "react";

import { addToCart, getCartTotal } from "../utils/cart"
import getFormattedPrice from "../utils/price-format"
import { Link, useLocation } from "react-router-dom"
import CreateOrderModal from "../components/CreateOrderModal";


export default function CheckoutPage(){
   
   const location=useLocation()
    const[cart,setCart]=useState(location.state)
    



    return(
        <div className="w-full min-h-screen bg-[#FFFAF7] font-sans text-secondary">
            <div className="w-ful  max-w-6xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">

                {/* Cart items */}
                <div className="w-full lg:flex-1">

                    <div className="flex items-end justify-between pb-4 border-b border-gray-200">
                        <h1 className="font-heading text-3xl lg:text-4xl font-semibold text-secondary">
                            Checkout
                        </h1>
                        <span className="text-sm text-gray-500">totalItems items</span>
                    </div>

                    <div className="flex flex-col gap-4 mt-6">
                        {
                            cart.map(
                                (item,index)=>{
                                    return(
                                        <div key={item.product.productId} className="bg-white w-full rounded-xl border border-accent/20 p-4 flex items-center gap-4">

                                            <img
                                                className="w-[80px] h-[100px] lg:w-[100px] lg:h-[120px] object-cover rounded-lg"
                                                src={item.product.image}
                                            />

                                            <div className="flex-1 flex flex-col gap-1">
                                                <h2 className="font-heading text-base lg:text-lg font-semibold text-secondary">
                                                    {item.product.name}
                                                </h2>
                                                {
                                                    item.product.labelledPrice > item.product.price &&
                                                    <span className="text-sm text-gray-500 line-through">
                                                        {getFormattedPrice(item.product.labelledPrice)}
                                                    </span>
                                                }
                                                <p className="text-accent font-semibold text-sm">
                                                    {getFormattedPrice(item.product.price)}
                                                </p>
                                            </div>

                                            <div className="flex flex-col lg:flex-row items-end lg:items-center gap-3 lg:gap-8">
                                                <div className="w-[100px] h-[34px] border border-accent/30 rounded-lg flex items-center justify-between px-3">
                                                    <button
                                                        className="text-lg font-bold cursor-pointer hover:text-accent"
                                                        onClick={
                                                            ()=>{
                                                                
                                                               const newCart = [...cart]
                                                                newCart[index].quantity -= 1
                                                                if(newCart[index].quantity <= 0){
                                                                newCart.splice(index , 1)
                                                        }
                                                        setCart(newCart)
                                                            }
                                                        }
                                                    >-</button>
                                                    <span className="text-sm font-semibold">{item.quantity}</span>
                                                    <button
                                                        className="text-lg font-bold cursor-pointer hover:text-accent"
                                                        onClick={
                                                            ()=>{
                                                                 const newCart = [...cart]
                                                                 newCart[index].quantity += 1
                                                                 setCart(newCart)
                                                              
                                                            }
                                                        }
                                                    >+</button>
                                                </div>

                                                {/* line total */}
                                                <p className="text-base lg:text-lg font-semibold text-secondary lg:min-w-[120px] lg:text-right">
                                                    {getFormattedPrice(getCartTotal(cart))}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                }
                            )
                        }
                    </div>
                </div>

                {/* Order summary */}
                                {/* Order summary */}
                {
                    cart.length > 0 &&
                    <div className="w-full lg:w-[340px] h-fit lg:sticky lg:top-6 bg-peach border border-accent/20 rounded-xl p-6">
                        <h2 className="font-heading text-xl font-semibold text-secondary">Order Summary</h2>

                        <div className="flex justify-between text-sm mt-5">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="text-secondary">{getFormattedPrice(getCartTotal(cart))}</span>
                        </div>

                        <div className="flex justify-between items-center mt-5 pt-5 border-t border-accent/20">
                            <span className="font-semibold text-secondary">Total</span>
                            <span className="font-heading text-xl font-semibold text-secondary">
                                {getFormattedPrice(getCartTotal(cart))}
                            </span>
                        </div>

                         <div  >
                            <CreateOrderModal cart={cart}/>
                        </div>

                 
                    </div>
                }

            </div>
        </div>
    )
}