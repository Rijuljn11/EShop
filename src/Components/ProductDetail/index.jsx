import React, {useState, useEffect} from "react";
import axios from "axios";
import Detail from "./Detail";
import { useParams } from "react-router-dom";

const ProductDetail=() =>{
    const {id}= useParams();
    const [product , setProduct] = useState({});
    

    const getProduct =()=> {
        axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
        .then(response=> setProduct(response.data))
        .catch(error=> console.log(error))
    }
    //useEffect is used to render things as soon as the page loads.

    useEffect(()=>{
        getProduct();
    },[id])

  


    return(
        
       <div className="container">
        
        
            { product && 
            <Detail data={product} /> } 
    
       </div>
    )
}
export default ProductDetail;