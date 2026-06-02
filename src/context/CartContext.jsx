import { createContext, useContext, useMemo, useState } from "react";
import { initialProducts } from "../data/Product";
import { ToastContainer, toast, Bounce } from 'react-toastify';

const CartContext = createContext();
export const CartProvider = (props) => {

    const [cart, setCart] = useState([])
    const products = initialProducts;
    const addToCart = (product) => {
        toast.success('Item added to cart!', {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prevCart) => {
            // Below we are checking if the cart is having that same item already which we just addtocart
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                // Below if the product that we added to cart is already there in cart we increase the qty by 1
                return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                )
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        })

    }
    const removeFromCart = (productId, removeAll = false) => {
        toast.success('Item removed from cart!', {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prevCart) => {
            // Below we are checking if the cart is having that same item already which we just addtocart
            const existingItem = prevCart.find((item) => item.id === productId);

            // If the item is not there we return previous cart
            if (!existingItem) {
                return prevCart;
            }
            if (removeAll || existingItem.quantity == 1) {
                //So below we are removing the product. Suppose if there is only one product in the cart and we remove it.
                return prevCart.filter((item) => item.id !== productId);
            } else {
                // Below we decrease the qty by 1
                return prevCart.map((item) => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
            }
        })
    }

    const clearCart = () => setCart([]);

    // So we have use Memo for cart count. It will be triggered when cart is updated. 
    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

    return (
        <CartContext.Provider value={{ products, cart, addToCart, clearCart, removeFromCart, cartCount, cartTotal }}>
            {props.children}
        </CartContext.Provider>
    )
}

// The reason for below code is so that if we need to use cartContext we cal directly call below line
export const useCart = () => useContext(CartContext);