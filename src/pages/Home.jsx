import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home() {
    
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search,setSearch]=useState("")
    const [currentPage,setCurrentPage]=useState(1)

    useEffect(() => {
        async function loadProducts() {
            setLoading(true);

            try {
                const data = await getProducts();
                setProducts(data.products);
            } catch (err) {
                console.error(err);
                setError("There was an error fetching products.");
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);
    

    if (loading) {
        return <h2 className="loading">Loading...</h2>;
    }

    if (error) {
        return <h2 className="error">{error}</h2>;
    }

    const filteredproducts=products.filter((product)=>{
        return product.title.toLowerCase().includes(search.toLowerCase());
            
    })

    const productsPerPage=25;
    const lastProductIndex=currentPage*productsPerPage;
    const firstProductIndex=lastProductIndex-productsPerPage;

    const currentProducts=filteredproducts.slice(firstProductIndex,lastProductIndex);

    const totalPages=Math.ceil(filteredproducts.length/productsPerPage)


    return (
        <div className="home">
            <div className="search-bar">
                <input 
                placeholder="Search products"
                type="text"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}/>
            </div>
            <h1>Products</h1>

            {filteredproducts.length === 0 ? (
                <p className="no-products">No products found.</p>
            ) : (
                
                <div className="product-grid">
                    {currentProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}

            {filteredproducts.length > 0 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}

        </div>
    );
}

export default Home;