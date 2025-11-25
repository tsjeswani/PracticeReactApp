import React from 'react'
import { ProductsInfo } from '../ProductsInfo'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const Products = () => {
    var[items,setItems]=useState(ProductsInfo);
 return (
    <div>
      {items.map((product)=>{
        //return <SingleProduct product={product}></SingleProduct>
        return (
            <div>
                <h3>{product.name}</h3>
                <Link to={`/product/${product.id}`}>Click Here for more Info......</Link>
              </div>  

        )
      })}
    </div>
  )
}


export default Products
