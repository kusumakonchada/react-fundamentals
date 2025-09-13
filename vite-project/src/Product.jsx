import "./Product.css"
function Product(person){
    const titleStyle={
        fontSize:'30px',
        fontweight:'bold',
        color:'black'
    }

    return(
        <div className="container">
          
            <p style={titleStyle}> productname:{person.productName}</p>
            <p className="price">price is:{person.price}</p>
            <p>{person.stock===true? <span className ="style1">in stock</span>:<span className="style2">out of stock</span>}</p>
            
            
            
            
        </div> 
    )

}
export default Product;