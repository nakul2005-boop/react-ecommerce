import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

function Checkout(){
    const { cart } = useContext(CartContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPincode] = useState("");

    const totalPrice = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    function handleOrder(e) {
        e.preventDefault();

        alert("Order placed successfully!");

        console.log({
            name,
            email,
            phone,
            address,
            city,
            pincode,
            cart,
        });
    }

    return (
        <div className="checkout">

            <h1>Checkout</h1>

            <div className="checkout-container">

                <form
                    className="checkout-form"
                    onSubmit={handleOrder}
                >

                    <label>Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Phone</label>
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />

                    <label>Address</label>
                    <textarea
                        rows="4"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />

                    <label>City</label>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                    />

                    <label>Pincode</label>
                    <input
                        type="text"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        required
                    />

                    <button
                        className="order-btn"
                        type="submit"
                    >
                        Place Order
                    </button>

                </form>

                <div className="order-summary">

                    <h2>Order Summary</h2>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="summary-item"
                        >
                            <p>{item.title}</p>

                            <p>
                                {item.quantity} × $
                                {item.price}
                            </p>
                        </div>
                    ))}

                    <hr />

                    <h3>
                        Total:{" "}
                        {totalPrice.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                        })}
                    </h3>

                </div>

            </div>

        </div>
    );
}

export default Checkout;