
function Product(person){

    return(
        <div>
            <p> {person.productName}</p>
            <p>{person.price}</p>
            <p>{person.isavailable}</p>
            
        </div>
    )

}
export default Product;