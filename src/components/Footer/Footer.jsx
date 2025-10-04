import { Col, Container, Row } from "react-bootstrap";
import "./footer.css"
const Footer =()=>{
    return(
        <footer>
            <Container> 
                <Row className="footer-row">
                    <Col sm={5} md={3} className="box">
                        <div className="logo">
                            <ion-icon name="bag" className="icon"></ion-icon>
                            <h1>Multimart</h1>
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed ad  consequuntur fugit, odit repellat libero facere soluta accusantium praesentium inventore, numquam possimus enim?
                        </p>
                    </Col>
                    <Col sm={5} md={3} className="box">
                        <h2>About Us</h2>
                        <ul>
                            <li>Careers</li>
                            <li>Our Stores</li>
                            <li>Our Cares</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </Col>
                    <Col sm={5} md={3} className="box">
                        <h2>Customer Care</h2>
                        <ul>
                            <li>Help Center </li>
                            <li>How to Buy </li>
                            <li>Track Your Order </li>
                            <li>Corporate & Bulk Purchasing </li>
                            <li>Returns & Refunds </li>
                        </ul>
                    </Col>
                    <Col sm={5} md={3} className="box">
                        <h2>Contact Us</h2>
                        <ul>
                            <li>70 Washington Square South, New York, NY 10012, United States </li>
                            <li>Email: uilib.help@gmail.com</li>
                            <li>Phone: +1 1123 456 780</li>
                        </ul>
                    </Col>

                    
                </Row>
            </Container>
        </footer>
    )
}
export default Footer;