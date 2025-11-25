import React from 'react'
import { ProductsInfo } from '../ProductsInfo'
import OneProduct from './OneProduct';
import { useState } from 'react'
const AllProducts = ({cart,setCart}) => {
    var[items,setItems]=useState(ProductsInfo);
  return (
    <div>
      {items.map((item)=>{
        return(<OneProduct item={item} cart={cart} setCart={setCart}></OneProduct>)
      })}
    </div>
  )
}

export default AllProducts
