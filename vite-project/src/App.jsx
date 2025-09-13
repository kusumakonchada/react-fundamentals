
import Product from "./Product.jsx"
function App() {
    const productName="cell"
    const price=27000
    const isavailable=true
  
  return (
   <>
    <p>{isavailable===true?"availablestock":"out of stock"}</p>
    <Product productName={productName} price={price} isavailable={isavailable}/>
    </>
  
      
  )
}
 
export default App
