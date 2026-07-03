import { Link } from "react-router-dom"
import "./Navbar.css"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar(){

    const {cart}=useContext(CartContext)

    const totalCart=cart.reduce((total,item)=>{
        return total+item.quantity
    },0)

    return(
        <header>
            <nav>
                <h2>🛍 ShopHub</h2>
                <div>
                    <Link to={"/"}>Home</Link>
                    <Link to={"/cart"}>Cart({totalCart})</Link>
                </div>
            </nav>
        </header>
    )
}
export default Navbar