import Select from 'react-select'
import { products } from '../utils/products'
import { hover } from '@testing-library/user-event/dist/hover'

const options = [
    {value:"sofa" , label: "sofa"},
    { value: "chair", label: "Chair" },
    { value: "watch", label: "Watch" },
    { value: "mobile", label: "Mobile" },
    { value: "wireless", label: "Wireless" },
]
const customStyles = {
    control:(provided) =>({
        ...provided,
        backgroundColor: "#0f3460",
         color: "white",
        borderRadius: "5px",
        border: "none",
        boxShadow: "none",
        width: "200px",
        height: "40px",
    }),
    options: (provided , state) =>({
        ...provided,
        backgroundColor: state.isSelected ? "#0f3460" : "white",
        color: state.isSelected ? "white" : "#0f3460",
        "&:hover":{ backgroundColor: "#0f3460" , color: "white"}
    }),
    singleValue: (provided) => ({
        ...provided,
        color: "white",
    }),
}
const FilterSelect =({setFilterList})=>{
    const handelChange = (selectedOption) =>{
        setFilterList(products.filter(item => item.category === selectedOption.value))
    }
    return(
        <div className='filter-select text-center text-md-start'>
                <Select 
                className='justify-content-center'
                options={options}
                defaultValue={{value:"" , label: "Filter By Category"}}
                styles={customStyles}
                onChange={handelChange}
                />
        </div>
        
    )
}

export default FilterSelect;