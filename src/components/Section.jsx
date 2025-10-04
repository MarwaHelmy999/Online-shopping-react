import {Container, Row } from "react-bootstrap"
import ProductCard from "./ProductCard/ProductCard"

const Section = ({title ,bgColor, productItem})=>{
    return(
        <section style={{background: bgColor}}>
            <Container >
                <div className="heading text-center">
                    <h1>{title}</h1>
                </div>
                <Row className="justify-content-center">
                    {productItem.map((productItem)=>{
                        return(
                            <ProductCard
                            key={productItem.id}
                            title={title}
                            productItem={productItem}
                            />
                        )
                    })}
                </Row>
            </Container>
        </section>
    )
}

export default Section