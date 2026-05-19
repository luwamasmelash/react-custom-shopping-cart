import React from 'react'
import { product } from '../../data'
import { Card } from '../card/Card'

export const Products = ({addtocart}) => {
  return (
    <div className='products'>
        {product.map(item=>
            <Card key={item.id} item={item} addtocart={addtocart}/>
        )
        }

    </div>
  )
}
