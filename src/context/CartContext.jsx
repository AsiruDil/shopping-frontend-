
import { createContext, useContext, useState } from "react";

import {
    getCart,
    addToCart as addProductToCart,
    getCartTotal
} from "../utils/cart";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [cart, setCart] = useState(getCart());

    // Add product
    function addToCart(product, quantity = 1) {

        addProductToCart(product, quantity);

        setCart(getCart());
    }

    // Remove product
    function removeFromCart(productId) {

        addProductToCart(
            { productId },
            -1
        );

        setCart(getCart());
    }

    // Update quantity
    function updateQuantity(product, quantityChange) {

        addProductToCart(product, quantityChange);

        setCart(getCart());
    }
    // Clear cart
    function clearCart() {
        localStorage.setItem("cart", "[]");
        setCart([]);
    }

    // Cart count
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Cart total
    const cartTotal = getCartTotal(cart);

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,
                cartTotal,
                addToCart,
                removeFromCart,
                updateQuantity,
                updateQuantity,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
