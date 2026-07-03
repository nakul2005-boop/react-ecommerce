import { Link } from "react-router-dom"
import "./ProductCard.css"

function ProductCard({product}){
    return(
        <Link to={`/product/${product.id}`}>
            <div className="card">

                <div className="image-container">
                    <img src={product.thumbnail} alt={product.title} />
                    <span className="rating">⭐ {product.rating}</span>
                </div>

                <div className="card-info">
                    <h3>{product.title}</h3>
                    <p className="price">
                        {product.price.toLocaleString("en-US",{
                            style: "currency",
                            currency: "USD",
                        })}
                    </p>
                </div>

            </div>
        </Link>
    )
}
export default ProductCard