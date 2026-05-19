import React,{useState, useEffect} from 'react'
import './Cart.scss'

export const Cart = ({cart,setCart,handleproductQuantity}) => {
    const [price,setPrice]=useState(0)
    const handlePrice=()=>{
        let totalAmount=0
        cart.map(item=>{
            totalAmount += item.Cartamount * item.price
        })
        setPrice(totalAmount)
    }
    useEffect(()=>{
        handlePrice()
    },[])
const removeProduct= id =>{
    const newList=cart.filter(item =>item.id !==id )
    setCart(newList)
}
  return (
    <div className='cart'>
        {cart.map((item)=>(
            <div className="cart-box" key={item.id}>
                <div className="cart-img">
                    <img src={item.image} alt="" />
                    <p>{item.title}</p>
                </div>
                <div>
                    <button onClick={()=>handleproductQuantity(item, +1)}>+</button>
                    <button >{item.amount}</button>
                    <button onClick={()=>handleproductQuantity(item, -1)}>-</button>
                </div>
                <div>
                    <span>{item.price}</span>
                    <button onClick={()=>removeProduct(item.id)}>remove</button>
                </div>
                <div className="total">
                    <span>total price: $price</span>
                </div>
            </div>
              
        ))}
     

    </div>
  )
}
