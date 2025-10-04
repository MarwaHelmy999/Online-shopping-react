import { useEffect , memo} from "react"
import ProductCard from "./ProductCard/ProductCard"
import { Row } from "react-bootstrap"
const ShopList =({productItems})=>{
    useEffect(()=>{} , [productItems])
    if (productItems.length === 0 ){
        return <h1 className="not-found">Product Not Found !! </h1>
    }
    return(
        <Row className="justify-content-center">
            {productItems.map((productItem)=>{
                return(
                    <ProductCard 
                        key={productItem.id}
                        title={null}
                        productItem={productItem}
                    />
                )
            })}
        </Row>
    )
}
export default memo(ShopList)