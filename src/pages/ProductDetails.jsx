import "./ProductDetails.css";
import { useContext, useEffect, useState } from "react";
import { getProduct } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();
    const {addToCart}=useContext(CartContext)

    useEffect(() => {
        async function loadProduct() {
            setLoading(true);

            try {
                const data = await getProduct(id);
                setProduct(data);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch product.");
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [id]);

    if (loading) {
        return <h2 className="loading">Loading...</h2>;
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    if (!product) {
        return null;
    }

    return (
        <div className="product-details">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="product-content">

                <div className="image-section">
                    <img
                        src={product.images[0]}
                        alt={product.title}
                    />
                </div>

                <div className="info-section">

                    <h1>{product.title}</h1>

                    <p className="product-rating">
                        ⭐ {product.rating}
                    </p>

                    <p className="price">
                        {product.price.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                        })}
                    </p>

                    <p><strong>Brand:</strong> {product.brand}</p>

                    <p><strong>Category:</strong> {product.category}</p>

                    <p className="description">
                        {product.description}
                    </p>

                    <button className="cart-btn" onClick={()=>addToCart(product)}>
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;