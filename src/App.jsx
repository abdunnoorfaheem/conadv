
import './App.css'
import Cart from './components/Cart'
import ProductList from './components/ProductList'
import { CartProvider } from './context/CartContext'

function App() {
  

  return (
   <>
     <CartProvider>
      <div style={{ display: "flex", gap: "40px" }}>
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
   </>
  )
}

export default App
