import React from 'react'
import type { ProductType } from '../types/ProductTypes'

type ProductPropsType ={
    productObj:ProductType;
}
function Product(props : ProductPropsType) {
    console.log(props);
    
  return (
    <div className='card'>
      <img src={props.productObj.productImage} alt="" />
      <div className="card-body">
        <p>
           {props.productObj.productName} 
        </p>
        <p>
            {props.productObj.productPrice}
        </p>
      </div>
    </div>
  )
}

export default Product
