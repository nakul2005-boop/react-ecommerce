export async function getProducts () {
    const response=await fetch(`https://dummyjson.com/products?limit=194`)

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }
    return await response.json()
}
    
export async function getProduct(id) {
    const response=await fetch(`https://dummyjson.com/products/${id}`)
    if(!response.ok){
        throw new console.error("Failed to fetch product ");
        
    }
    return await response.json()
    
}
    
