import { Container } from "react-bootstrap"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import {SliderData} from "../utils/products"
import SlideCard from "./SliderCard/SliderCard.jsx"
const SliderHome =()=>{
    const settings = {
       nav: false,
       infinite: true,
       SlidesToShow: 1,
       SlidesToScroll: 1,
       autoplay: true 
    }
    return(
        <section className='homeSlide'>
            <Container>
                <Slider {...settings}>
                    {
                        SliderData.map((value , index)=>{
                            return(
                                <SlideCard key={index} title={value.title} cover = {value.cover} desc = {value.desc}/>
                            )
                        })
                    }
                </Slider>
            </Container>
        </section>
    )
}
export default SliderHome;
