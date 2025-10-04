import { useState } from "react"
import { Container } from "react-bootstrap"
import { products } from "../../utils/products"
import "./SearchBar.css"
const SearchBar =({setFilterList})=>{
    const [SearchWord , setSearchWord] =  useState(null)
    const handelChange = (input)=>{
        setSearchWord(input.target.value)
        setFilterList(
            products.filter((item)=>
            item.productName?.toLowerCase().includes(SearchWord?.toLowerCase())
            )
        )
    }
    return(
        <Container>
            <div className="Search-container">
                <input type="text" placeholder="Search..." onChange={handelChange}/>
                <ion-icon className= "search-icon" name = "search-outline"></ion-icon>

            </div>
        </Container>
    )
}
export default SearchBar