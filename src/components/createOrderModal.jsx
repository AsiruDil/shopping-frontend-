import { useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import api from "../utils/api";

function Field({ label , placeholder , value , onChange }){
    return(
        <div className="w-full flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-secondary/70">{label}</label>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full h-11 bg-white border border-accent/20 rounded-lg px-3 text-sm text-secondary placeholder:text-gray-400 outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all duration-200"
            />
        </div>
    )
}

export default function CreateOrderModal(props){

    const [isModalOpen , setIsModalOpen] = useState(false)
    const [firstName , setFirstName] = useState("")
    const [lastName , setLastName] = useState("")
    const [addressLineOne , setAddressLineOne] = useState("")
    const [addressLineTwo , setAddressLineTwo] = useState("")
    const [city , setCity] = useState("")
    const [state , setState] = useState("")
    const [postalCode , setPostalCode] = useState("")
    const [phone , setPhone] = useState("")

    const cart = props.cart;

    async function createOder(){
        try{

            const token = localStorage.getItem("token")

            const data = {
                firstName,
                lastName,
                addressLineOne,
                addressLineTwo,
                city,
                state,
                postalCode,
                phone,
                items : []
            }

            for(let i=0; i<cart.length; i++){
                const item = cart[i]
                data.items.push(
                    {
                        productId : item.product.productId,
                        quantity : item.quantity
                    }
                )
            }

            await api.post("/orders" , data , {
                headers : {
                    Authorization : "Bearer " + token
                }
            })
            toast.success("Order created successfully!")
            setIsModalOpen(false)

        }catch(error){
            toast.error(error?.response?.data?.message || "An error occurred while creating the order.")
        }
    }

    return(
        <>
        <button className="mt-4 w-full h-12 bg-accent text-white text-sm font-semibold uppercase  rounded-md flex justify-center items-center hover:opacity-90 transition-opacity duration-300" onClick={() => setIsModalOpen(true)}>Order now</button>
        {
            isModalOpen &&
            createPortal(
                <div className="fixed inset-0 z-[100] bg-black/60 flex justify-center items-center p-4">
                    <div className="w-full max-w-[522px] max-h-[80vh] overflow-y-auto bg-peach border border-accent/20 rounded-2xl shadow-2xl font-sans text-secondary">

                        {/* Header */}
                        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-accent/20">
                            <div>
                                <h1 className="font-heading text-2xl font-semibold normal-case text-secondary">Shipping Details</h1>
                                <p className="text-sm text-secondary/60 mt-1">Where should we deliver your order?</p>
                            </div>
                            <button
                                className="w-9 h-9 flex items-center justify-center rounded-full text-xl text-secondary/60 hover:bg-white hover:text-accent cursor-pointer transition-colors duration-200"
                                onClick={() => setIsModalOpen(false)}>
                                &times;
                            </button>
                        </div>

                        {/* Form */}
                        <div className="px-6 py-5 flex flex-col gap-5">

                            <div>
                                <p className="font-heading text-sm font-semibold text-accent mb-3">Contact</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Field label="First Name" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                    <Field label="Last Name" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                    <div className="sm:col-span-2">
                                        <Field label="Phone" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p className="font-heading text-sm font-semibold text-accent mb-3">Address</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="sm:col-span-2">
                                        <Field label="Address Line 1" placeholder="Address Line 1" value={addressLineOne} onChange={(e) => setAddressLineOne(e.target.value)} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <Field label="Address Line 2" placeholder="Address Line 2" value={addressLineTwo} onChange={(e) => setAddressLineTwo(e.target.value)} />
                                    </div>
                                    <Field label="City" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
                                    <Field label="State" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} />
                                    <Field label="Postal Code" placeholder="Postal Code" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-6 pb-6 pt-2 flex flex-row gap-3">
                            <button
                                className="flex-1 h-12 bg-white text-secondary border border-accent/30 text-sm font-semibold uppercase tracking-wide rounded-md cursor-pointer hover:bg-white/60 transition-colors duration-300"
                                onClick={() => setIsModalOpen(false)}>
                                Cancel
                            </button>
                            <button
                                className="flex-1 h-12 bg-accent text-white text-sm font-semibold uppercase tracking-wide rounded-md cursor-pointer hover:opacity-90 transition-opacity duration-300"
                                onClick={createOder}>
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )
        }
        </>
    )
}