import { Container, Nav, Navbar } from "react-bootstrap"
import "./Navbar.css"
import { Link } from "react-router-dom"
import { useState } from "react"
import { useSelector } from "react-redux"
const NavBar =()=>{
    const[expand , setExpand] = useState(false)
    // const {cartList} = useSelector((state) => state.cart);
    return(
        <Navbar 
        fixed="top" 
        expand="md"
        >
            <Container className="navbar-container">
                <Navbar.Brand to = "/" >
                    <ion-icon name="bag" className="navv-icon"></ion-icon>
                    <h2 className="title">OUR STORE</h2>
                </Navbar.Brand>
                <div className="d-flex">
                    <div className="media-cart">
                        <Link
                        aria-label="Go to Cart Page"
                        to="/cart"
                        className="cart"
                        // data-num = {cartList.length}
                        >
                            <i className="fas fa-shopping-cart"></i>
                        </Link>
                    </div> 
                    <Navbar.Toggle aria-controls="basic-navbar-nav" className="togglerIcon"
                    onClick={()=>{
                        setExpand(expand ? false : "expanded")
                    }}
                    >
                        <i className="fas fa-bars burger"></i>
                    </Navbar.Toggle> 
                </div>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="justify-content-end align-items-center flex-grow-1 pe-3">
                        <Nav.Item>
                            <Link
                                aria-label="Go to Home Page"
                                className="navbar-link"
                                to="/"
                                onClick={() => setExpand(false)}  
                            >
                                <span className="nav-link-label">Home</span>
                            </Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Link
                                aria-label="Go to Home Page"
                                className="navbar-link"
                                to="/shop"
                                onClick={() => setExpand(false)}  
                            >
                                <span className="nav-link-label">Shop</span>
                            </Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Link
                                aria-label="Go to Home Page"
                                className="navbar-link"
                                to="/cart"
                                onClick={() => setExpand(false)}  
                            >
                                <span className="nav-link-label">Cart</span>
                            </Link>
                        </Nav.Item>
                        
                        <Nav.Item className="expanded-cart">
                                <Link
                                    aria-label="Go to Cart Page"
                                    to="/cart"
                                    className="cart"
                                    // data-num = {cartList.length}
                                    >
                                    <i className="fas fa-shopping-cart"></i>
                                </Link>
                        </Nav.Item>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}
export default NavBar


