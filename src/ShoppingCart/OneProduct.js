import React from 'react'

const OneProduct = ({item,cart,setCart}) => {
    var{id,name,price,image}=item;
    var addProductToCart=(item)=>{
        setCart([...cart,item]);
    }
    var removeProductFromCart=(item)=>{
        var balanceItems=cart.filter((i)=>{
            return (item.id!==i.id)
        })
        setCart(balanceItems);
    }
  return (
    <div>
      <h3>Name: {name}</h3>
      <h3><i>Rs.{price}</i></h3>
      <img src={image} alt={name} width="130px"></img>
      <button onClick={()=>{addProductToCart(item)}}>Add Product to cart</button>
      <button onClick={()=>{removeProductFromCart(item)}}>Remove Product from cart</button>

    </div>
  )
}

export default OneProduct
