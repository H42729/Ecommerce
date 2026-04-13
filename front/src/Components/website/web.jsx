import React from 'react'
import { Link } from 'react-router-dom';
import './Head.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
export default function Web() {
  return (
    
         <div>
            
            <h1>
                <img src="https://t4.ftcdn.net/jpg/03/04/45/39/240_F_304453978_iDgX3VrXdHzgN4GrhLqgRxe1ILgEUUX3.jpg" width={90} height={90}></img>
                Electrovista Plus Shop
                  </h1>
        
        {/* navbar */}
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <a className="navbar-brand nav-underline" href="#">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368"><path d="M180-120q-25 0-42.5-17.5T120-180v-76l160-142v278H180Zm140 0v-160h320v160H320Zm360 0v-328L509-600l121-107 190 169q10 9 15 20.5t5 24.5v313q0 25-17.5 42.5T780-120H680ZM120-310v-183q0-13 5-25t15-20l300-266q8-8 18.5-11.5T480-819q11 0 21.5 3.5T520-804l80 71-480 423Z" /></svg>
                    Home
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item nav-underline">
                        <Link to='/login'>  <a className="nav-link  " aria-current="page" href="#"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368"><path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z" /></svg>Login</a></Link>
                        </li>
                        <li className="nav-item nav-underline">
                          <a className="nav-link " href="#"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368"><path d="M280-40q-33 0-56.5-23.5T200-120v-720q0-33 23.5-56.5T280-920h400q33 0 56.5 23.5T760-840v720q0 33-23.5 56.5T680-40H280Zm0-120v40h400v-40H280Zm0-80h400v-480H280v480Zm0-560h400v-40H280v40Zm0 0v-40 40Zm0 640v40-40Z" /></svg>Moblies</a>
                        </li>
                        <li className="nav-item nav-underline">
                            <a className="nav-link" aria-disabled="true" href='#'>Home Applicance</a>
                        </li>
                        <li className="nav-item nav-underline ">
                            <a className="nav-link" aria-disabled="true" href='#'>Top Deals</a>
                        </li>
                        <li className="nav-item nav-underline">
                            <a className="nav-link" aria-disabled="true" href='#'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5f6368"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" /></svg>Cart</a>
                        </li>
                    </ul>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"></input>
                        <button className="btn btn-outline-success" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>
         <div className='row'>
               <center> <h2> Best Mobile Under 10,000-20,000</h2></center>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/81oKOk65TgL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3 ">
                        <h5 className="card-title">Samsung Galaxy M15 5G</h5>
                        <p className="card-text">₹12,000</p>
                       <Link to="/samsung"><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                       <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/710bX+jrz-L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Redmi Note 13 5G</h5>
                        <p className="card-text">₹18,000</p>
                        <Link to='/Redmi'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/61QRgOgBx0L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">OnePlus Nord CE 3 Lite 5G</h5>
                        <p className="card-text">₹17,000</p>
                       <Link to='OnePlus'> <a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                       <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71AUNTs39lL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Realme Narzo N65 5G</h5>
                        <p className="card-text">₹12,500</p>
                        <Link to='RealmeNarzo'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/61-8jooXyhL._SX679_.jpg" className="card-img-top" alt="..." ></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Vivo y27 5G</h5>
                        <p className="card-text">₹15,000</p>
                       <Link to='vivo'>   <a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                       <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/715oUyVQmWL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Realme Narzo 70 Turbo 5G </h5>
                        <p className="card-text">₹16,500</p>
                        <Link to='realme'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
            </div>
            <div className='row'>
                <center><h2> Best Mobile Under 20,000-30,000</h2></center>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/61g1pqSjAhL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Oneplus Nord CE4</h5>
                        <p className="card-text">₹23,500</p>
                        <Link to='Nord'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71VW8LmqqPL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Redmi Note 13 Pro 5G</h5>
                        <p className="card-text">₹24,000</p>
                        <Link to='Note'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/61SnaL4+EFL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">IQOO Z9s Pro 5G</h5>
                        <p className="card-text">₹25,000</p>
                        <Link to='Iqoo'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/616wnQmPQ-L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">OnePlus Nord 4 5G</h5>
                        <p className="card-text">₹29,999</p>
                        <Link to='OneplusNord'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/610Q2I5Or8L._SX679_.jpg" className="card-img-top" alt="..." ></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Samsung Galaxy S23 FE 5G</h5>
                        <p className="card-text">₹29,000</p>
                        <Link to='Galaxy'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71kyBaSG1-L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">OnePlus 11R 5G </h5>
                        <p className="card-text">₹28,000</p>
                        <Link to='OnePlusR'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
            </div>
            {/* Home Applicance */}
            <div className='row'>
                <center><h2> Home Appliances</h2></center>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/51ZykaL8q6L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Prestige Iris Plus 750 W</h5>
                        <p className="card-text">₹2,500</p>
                        <Link to='Presitage'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/51I6JVp8rjL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Havells Capture 500W  </h5>
                        <p className="card-text">₹2,200</p>
                       <Link to='Havells'> <a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                       <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/81FXcRKlcdL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Bosch TrueMixx Pro 1000W</h5>
                        <p className="card-text">₹6,600</p>
                       <Link to='Bosch'> <a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                       <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71QMLXD2QnL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Panasonic MX-AV325CB 600 Watt</h5>
                        <p className="card-text">₹5,190</p>
                        <Link to='Panasonic'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/7161CX7H8JL._SX679_.jpg" className="card-img-top" alt="..." ></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Havells HL7714/01, 1000 W </h5>
                        <p className="card-text">₹5,700</p>
                        <Link to='HavellsHL'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71W3IcDacdL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Usha Maximus Plus 800-Watt  </h5>
                        <p className="card-text">₹4,849</p>
                        <Link to='Usha'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
            </div>
            {/* Washing Machine */}
            <div className='row'>
                <center><h2>Washing Machine</h2></center>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71VsN9VQYzL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">LG 8 Kg 5 Star </h5>
                        <p className="card-text">₹35,000</p>
                        <Link to='Lg Wash'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71CjldyTN5L._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Godrej 6 Kg Eco-Wash </h5>
                        <p className="card-text">₹22,000</p>
                        <Link to='Godrej'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/81+63TOvlSL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Panasonic 7 kg 5 Star</h5>
                        <p className="card-text">₹26,000</p>
                        <Link to='PanasonicWash'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/61QjBtPiQrL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Whirlpool 8 Kg 5 Star  </h5>
                        <p className="card-text">₹18,999</p>
                        <Link to='Whirlpool'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71bmEAy-U1L._SX679_.jpg" className="card-img-top" alt="..." ></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">IFB 8 Kg 5 Star</h5>
                        <p className="card-text">₹33,000</p>
                        <Link to='Ifb'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark " style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/811q31+CkGL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title"> LG 9.0 Kg 5 Star</h5>
                        <p className="card-text">₹27,000</p>
                        <Link to='LWash'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
            </div>
            {/* Tv */}
            <div className='row'>
               <center> <h2>LED Tv</h2></center>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71tKQEE8ayL._SX522_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">VW 108ccm (50 inches) X Series </h5>
                        <p className="card-text">₹31,000</p>
                    <Link to='VW'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                    <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/81nikv9C6lL._SX522_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title"> Samsung 108 cm (43 inches) D Series</h5>
                        <p className="card-text">₹27,000</p>
                        <Link to='SamTv'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/710KMn9o8iL._SX522_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">LG 108 cm (43 inches) QNED</h5>
                        <p className="card-text">₹47,000</p>
                        <Link to='LgTv'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/71zFdS29uFL._SX522_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">TCL 108 cm (43 inches) Metallic </h5>
                        <p className="card-text">₹21,999</p>
                         <Link to='Tcl'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                         <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/81MRU+3RJLL._SX522_.jpg" className="card-img-top" alt="..." ></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Sony Bravia 139 cm (55 inches) </h5>
                        <p className="card-text">₹55,000</p>
                        <Link to='Sony'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="https://m.media-amazon.com/images/I/815Zwe7oWaL._SX679_.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">Acer 108 cm (43 inches) </h5>
                        <p className="card-text">₹27,000</p>
                        <Link to='Acer'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                    </div>
                </div>
                {/* smartwatch */}
                <div className='row'>
                    <center><h2>Smart Watch</h2></center>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/61Y8u2y5XOL._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Fire-Boltt Phoenix Pro  </h5>
                            <p className="card-text">₹1,100</p>
                             <Link to='FireBoltt'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                             <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/614FL+fa2ZL._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Fastrack Limitless Glide </h5>
                            <p className="card-text">₹1,199</p>
                            <Link to='Fastrack'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/71DrENOmw2L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Noise Canvas Smart Watch </h5>
                            <p className="card-text">₹1,499</p>
                            <Link to='Noise'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/61X2AJVyb4L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title"> Boat Storm Call 3 Smart Watch</h5>
                            <p className="card-text">₹999</p>
                            <Link to='Boat'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/618GEVZGzPL._SX679_.jpg " className="card-img-top" alt="..." ></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Noise Pro 5 Smart Watch </h5>
                            <p className="card-text">₹1,400</p>
                            <Link to='NoisePro'><a href="#" className="btn btn-dark w-100 ">Order Now</a></Link>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/61SAqqpss0L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Amazfit Active Edge Smart Watch </h5>
                            <p className="card-text">₹7,000</p>
                           <Link to='Amazon'> <a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                           <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                </div>
                {/* top deals */}
                <div className='row'>
                    <center><h2>Top Deals</h2></center>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/713SsA7gftL._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Apple iPhone 16  </h5>
                            <p className="card-text">₹89,900</p>
                            <a href="#" className="btn btn-dark w-100">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/71IfBk7ET0L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Samsung Galaxy S24 5G </h5>
                            <p className="card-text">₹56,000</p>
                            <a href="#" className="btn btn-dark w-100">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/61BzBUSEJ+L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Preethi Plastic Zodiac</h5>
                            <p className="card-text">₹14,000</p>
                            <a href="#" className="btn btn-dark w-100 ">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/71ydzmWXW0L._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">LG 164 cm (65 inches) 4K Ultra HD Smart LED TV 65UR7500PSC (Dark Iron Gray)</h5>
                            <p className="card-text">₹64,000</p>
                            <a href="#" className="btn btn-dark w-100">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/61nqDRdzBRL._SX679_.jpg" className="card-img-top" alt="..." ></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Fire-Boltt Ninja Call Pro Max  </h5>
                            <p className="card-text">₹14,000</p>
                            <a href="#" className="btn btn-dark w-100 ">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="https://m.media-amazon.com/images/I/41T9hDkxjUL._SX679_.jpg" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">Boult K10 Ear buds</h5>
                            <p className="card-text">₹3,000</p>
                            <a href="#" className="btn btn-dark w-100">Order Now</a>
                            <a href="#" className="btn btn-dark w-100 mt-1">Add to cart</a>
                        </div>
                    </div>
                </div>
            </div><br></br>
            <div className='details'>
                <div className='head'>
                    <h4>About</h4>
                </div>
                <div className='list'>
                    <ol>
                        <li>Contact</li>
                        <li>About Us</li>
                        <li>Top Stories</li>
                        <li>Coporate Information</li>
                    </ol>
                </div>
                <div className='head'>
                    <h4>Group Compaines</h4>
                </div>
                <div className='list'>
                    <ol>
                        <li>Samsaung</li>
                        <li>Myntra</li>
                        <li>Shospy</li>
                    </ol>
                </div>
                <div className='head'>
                    <h4>Help</h4>
                </div>
                <div className='list'>
                    <ol>
                        <li>Payment</li>
                        <li>Shipping</li>
                        <li>Cancellation&Return</li>
                        <li>FAQ</li>
                    </ol>
                </div>
                <div className='head'>
                    <h4>Consumer Policy</h4>
                </div>
                <div className='list'>
                    <ol>
                        <li>Privacy</li>
                        <li>Security</li>
                        <li>Term of use</li>
                        <li>Cancellation&Return</li>
                    </ol>
                </div>
                <div className='head'>
                    <h4>Email</h4>
                </div>
                <div className='list'>
                    <p>
                        Electriovista Plus Private Limited,
                        Buildings Alyssa, Begonia &
                        Clove Embassy Tech Village,
                        Outer Ring Road, Devarabeesanahalli Village,
                        Delhi, India.
                    </p>
                </div>
                <hr />
            </div>
    </div>
  )
}
