import React, { useState } from 'react'
import './styles.css';
function Counter() {
    const[count,setCount]=useState(0);
  return (

    <div className='container'>
    <div className='row'>
        <div className='col-md-4'>
            <img src="https://assets.ajio.com/medias/sys_master/root/20240507/mdc0/663a557116fd2c6e6af0eee9/-1117Wx1400H-467293008-brown-MODEL.jpg" style={{paddingLeft:'100px',paddingTop:'20px'}} className='w-100' alt=""></img>
        </div>
        <div className='col-md-8'>
            <div style={{paddingTop:'30px'}}></div>
            <h1>Tommy Hilfiger</h1>
            <p>Brand Logo Printed Spread Collar Shirt</p>
            <p>MRP₹ 5999</p><hr></hr>
            <p>Available offers</p>
            <p>Combo OfferBuy 2 items save ₹40; Buy 3 or more save ₹80See all productsT&C</p>
            <p>Special PriceGet extra 27% off (price inclusive of cashback/coupon)T&C</p>
            <label for="size">Size </label>
            <select name='size' id='size'>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
            </select>
            <div style={{display:'flex'}}>
                <div className='d-flex flex-row justify-content-start' >
                <div>
                    <p>Quantity :</p>
                </div>
                    <div className='d-flex flex-row justify-content-start'>
                        <div>
                           <button className='btn btn-primary'   onClick={() => setCount(count + 1)}>+</button>
 
                        </div>
                        <div>
                            <form>
                                <input style={{width:'50px'}} value={count}/>
                            </form>
                        </div>
                        <div>
                            <button className='btn btn-primary'   type='button'onClick={() => setCount(count - 1)}>-</button>

                        </div>
                    </div>
                 </div>
            </div>
            <button type='button' className='btn btn-danger'>Add to Cart</button>
            <button type='button' className='btn btn-danger' style={{marginLeft:'10px'}}>Buy Now</button>
            <hr></hr>
            

        </div>
        
    </div>
    </div>
  )
}

export default Counter
