import { Col, Container, Row } from "react-bootstrap"
import { serviceData } from "../../utils/products";
import "./style.css"
const Wrapper = ()=>{
    return(
       <section className='wrapper'>
            <Container>
                <Row>
                    {serviceData.map((val , index)=>{
                        return(
                            <Col xs = {9} sm ={5} md={3} style={{backgroundColor:val.background}} className='feature' key={index} >
                                    <div className="icon">
                                        {val.icon}
                                    </div>
                                    <h3>{val.title}</h3>
                                    <p>{val.subtitle}</p>
                            </Col>
                        )
                    })}
                </Row>
            </Container>
       </section>
    )
}

export default Wrapper;