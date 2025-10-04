import { Col, Container, Row } from "react-bootstrap"

const Cart = ()=>{
    return(
        <section className="cart-items">
            <Container>
                <Row className="justify-content-center">
                    <Col xs={12} md={8} className="cart-content">
                        <h1 className="no-items">No items are added to cart</h1>
                    </Col>
                    <Col xs={12} md={4}>
                        <div className="cart-total"> 
                            <h2 className="d_flex">Cart summary</h2>
                            <div>
                                <h4>Total Price :</h4>
                                <h3>$0.00</h3>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}
export default Cart;