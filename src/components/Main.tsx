import type { ProductType } from '../types/ProductTypes';
import Header from './Header';
import Product from './Product';

import React from 'react'
         
function Main() {

    let products:ProductType[]=[
    {
      productImage:'https://m.media-amazon.com/images/I/81EkAiUbMaL.AC_SX500.jpg',
      productName:'Sony',
      productPrice:7000000
    },
    {
       productImage:'https://m.media-amazon.com/images/I/71PJjjeM4bL.AC_SX500.jpg',
      productName:'TCL',
      productPrice:200000
    },
    {
       productImage:'https://m.media-amazon.com/images/I/81gdt-mAPSL.AC_SX500.jpg',
      productName:'Samsung',
      productPrice:400000
    }
  ]
 
 
  return (
    <div>
      <Header/>
    <div className='container d-flex' >
      <Product productObj = {products[0]}/>  
      <Product productObj = {products[1]}/>
      <Product productObj = {products[2]}/>
      </div>
    </div>
  )
}

export default Main;
