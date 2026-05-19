import React from 'react'
import './Card.scss'

export const Card = ({item,addtocart}) => {
    const {id,title,description,category,price,image}=item
  return (
    <div className='card'>
      <div className="container" >
       <img src={image} alt="" />
       <p>{category}</p>
       <p>{title}</p>
       <p>{description}</p>
       <p>${price}</p>
       <button onClick={()=>addtocart(item)}>Add to cart</button>
      </div>
    </div>
  )
}
