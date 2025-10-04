import { Col, Container, Row } from "react-bootstrap"
import Banner from "../components/Banner/Banner"
import { Fragment, useState } from "react"
import {products} from '../utils/products'
import ShopList from "../components/ShopList"
import FilterSelect from "../components/FilterSelect"
import SearchBar from "../components/SearchBar/SearchBar"
const Shop=()=>{
    const [FilterList , setFilterList] = useState(
        products.filter((item)=>item.category === "sofa")
    )  
    return(
        <Fragment>
            <Banner title="Product"/>
            <section className="filter-bar" >
                <Container className="filter-bar-contianer">
                    <Row className="justify-content-center text-center">
                        <Col md={4}>
                            <FilterSelect setFilterList={setFilterList}/>
                        </Col>
                        <Col md={8}>
                            <SearchBar setFilterList = {setFilterList}/>
                        </Col>
                    </Row>
                </Container>
                <Container>
                    <ShopList productItems={FilterList}/>
                </Container>
            </section>
        </Fragment>   
    )
}
export default Shop