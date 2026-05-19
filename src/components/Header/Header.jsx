import React from 'react'
import './Header.scss'

export const Header = ({setShow,size}) => {
  return (
    <div className='header'>
        <div className="container">
            <div className="left" onClick={()=>setShow(true)}>
                <h2>shopping cart</h2>
            </div>
            <div className="right" onClick={()=>setShow(false)}>
                <i className='fas fa-cart-plus '></i>
                <div className="count">{size}</div>
            </div>
        </div>

    </div>
  )
}
