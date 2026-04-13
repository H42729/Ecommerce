import React from 'react'

import Data from './Data';
import Itemcard from './Item';

export default function home() {
  return (
    <div className='container'>
        <h1 className='text-center'>
            All items
        </h1>
        <div className='row'>
            <div className='col-12'>
                {
                    Data.Productdata.map((item,index)=>{
                        return(
                            <Itemcard title={item.Product} Price={item.Price} item key={index}></Itemcard>
                        )
                    })
                }
            </div>
        </div>

    </div>
  )
}
