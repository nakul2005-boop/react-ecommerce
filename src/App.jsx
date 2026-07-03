import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from "./pages/Home"
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";
import Navbar from './components/Navbar';


function App() {
  return(
    <>
      <Navbar/>
      
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/product/:id' element={<ProductDetails/>}/>
          <Route path='/checkout' element={<Checkout/>}/>
          <Route path="*" element={<NotFound />} />
      </Routes>
    </>

  )
}
export default App
