import React from 'react'
import {useCart} from 'rect-use-cart'

export default function Cart() {
  const{
    isEmpty,
    totalUniqueItems,
    items,
    totalItems,
    emptyCart,
    updateItemQuantity,
    removeItem,
    cartTotal
  }=useCart();
  if(isEmpty) return <h1 className='text-center'>your cart is empty</h1>
  return (
    <div className='container py-4'>
        <div className='row justify-content-center'>
          <div className='col-12'>
            <h1>Cart({totalUniqueItems})total items:({totalItems})</h1>
            <table className='table table-sucess'>
              {
                items.map((item,index)=>{
                  return(
                    <tr key={index}>
                      <td>
                        {item.title}
                      </td>
                      <td>
                        {item.price}
                      </td>
                      <td>Quantity({item.quantity})</td>
                      <td>
                        <button className='btn btn-info me-1' onClick={() => updateItemQuantity(item.id,item.quqntity -1)}>-</button>
                        <button className='btn btn-info me-1' onClick={() => updateItemQuantity(item.id,item.quqntity +1)}>+</button>
                        <button className='btn btn-info me-1' onClick={() => removeItem(item.id)}>Remove</button>
                      </td>
                    </tr>
                  )
                })
              }
            </table>
          </div>
        </div>
    </div>
  )
}
