import { useContext } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
    const { cart } = useContext(CartContext);

    if (cart.length === 0) {
        return (
            <div className="empty-cart">
                <h1>Shopping Cart</h1>
                <p>Your cart is empty.</p>

                <Link to="/">
                    <button className="shop-btn">
                        Continue Shopping
                    </button>
                </Link>
            </div>
        );
    }

    const totalPrice=cart.reduce((total,item)=>{
        return total+(item.price * item.quantity);
    },0)

    return (
        <div className="cart">

            <h1>Shopping Cart</h1>

            <div className="cart-items">
                {cart.map((item) => (
                    <CartItem
                        key={item.id}
                        item={item}
                    />
                ))}
            </div>
            <div className="cart-summary">
                <h2>
                    Total:{" "}
                    {totalPrice.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                    })}
                </h2>
                <Link to={"/checkout"}>
                    <button className="checkout-btn">
                        Proceed to Checkout
                    </button>
                </Link>
            </div>

        </div>
    );
}

export default Cart;