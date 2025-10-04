import SliderHome from "../components/Slider";
import { Fragment } from "react";
import Wrapper from "../components/wrapper/Wrapper";
import Section from "../components/Section";
import {products, discoutProducts } from "../utils/products";
const Home = ()=>{
    const newArrivalData = products.filter(
        (item) => item.category === "mobile" || item.category === "wireless"
    );
    const bestSales = products.filter(
        (item) => item.category === "sofa"
    )
    return(
        <Fragment>
            <SliderHome />
            <Wrapper />
            <Section 
                title= "Big Discount"
                bgColor="#f6f9fc"
                productItem={discoutProducts}
            />
            <Section 
                title="New Arrivals"
                bgColor="white"
                productItem={newArrivalData}
            
            />
            <Section
                title="Best Sale"
                bgColor= "#f6f9fc"
                productItem={bestSales}
            />
        </Fragment>
    )
}
export default Home;