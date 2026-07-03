import { useContext } from "react";
import "./CartItem.css";
import { CartContext } from "../context/CartContext";

function CartItem({ item }) {

    const{removeFromCart,increaseQuantity,decreaseQuantity}=useContext(CartContext)


    return (
        <div className="cart-item">
            
            <img src={item.thumbnail} alt={item.title} />

            <div className="cart-info">
                <h2>{item.title}</h2>

                <p>
                    {item.price.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                    })}
                </p>

                <div className="quantity-control">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                >
                    Remove
                </button>

            </div>

        </div>
    );
}

export default CartItem;