import { Col } from "react-bootstrap"
import "./product-card.css"
const ProductCard =({title , productItem})=>{
    return(
        <Col xs = {10} sm = {5}  md={3} className="product" >
            {title === "Big Discount" ? (<span className="discount">{productItem.discount}% off</span>) : null}
            <img 
            src={productItem.imgUrl}
            alt=""
            loading="lazy"
            >
            </img>
            <div className="product-like">
                <ion-icon name="heart-outline"></ion-icon>
            </div>
            <div className="product-details">
                <h3>{productItem.productName}</h3>
                <div className="rate">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                </div>
                <div className="price">
                    <h4>${productItem.price}</h4>
                    <button
                         aria-label="Add"
                        type="submit"
                        className="add"
                    >
                        <ion-icon name="add"></ion-icon>
                    </button>
                </div>
            </div>
        </Col>
    )
}
export default ProductCard