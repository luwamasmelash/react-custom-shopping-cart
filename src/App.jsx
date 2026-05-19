import React,{useState} from 'react'
import { Header } from './components/Header/Header'
import { Products } from './components/products/Products'
import { Card } from './components/card/Card'
import { Cart } from './components/cart/Cart'
import './App.scss'

export const App = () => {
  const [show,setShow]=useState(true)
  const [cart,setCart]=useState([])
  const [warning,setWarning]=useState(false)
  const addtocart=(item)=>{
    let isproductpresent=false
    cart.forEach(product=>{
      if(item.id===product.id){
        isproductpresent=true
      }
    })
    if (isproductpresent){
      setWarning(true)
      setTimeout(()=>{
        setWarning(false)
      },3000)
      return
    }
    setCart([...cart,item])
  }
  const handleproductQuantity=(item,d)=>{
    let ind=-1
    cart.forEach((data,index)=>{
      if(data.id===item.id) ind=index
    })
    const tempArray=cart
    tempArray[ind].amount += d
    if(tempArray[ind].amount===0) tempArray[ind].amount=1
    setCart([...tempArray])
  }
  return (
    <div>
      <Header size={cart.length} setShow={setShow}/>
      {
        show?<Products addtocart={addtocart}/>: <Cart cart={cart} setCart={setCart} handleproductQuantity={handleproductQuantity}/>
      }
      
     
      
      {
        warning &&(
          <div className="warning">product is already added to your ccart</div>
        )
      }
    </div>
  )
}
