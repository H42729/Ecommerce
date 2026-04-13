import React from 'react'
import { useCart } from 'react-use-cart'
import { Link } from 'react-router-dom'


export default function Item(props) {
    const { addItem } = useCart()
    return (
        <div>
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
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3 ">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to="/samsung"><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to='/Redmi'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to='/OnePlus'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to='/RealmeNarzo'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to='/vivo'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className="card border-dark" style={{ width: "15rem" }}>
                    <img src="" className="card-img-top" alt="..."></img>
                    <div className="card-body  mb-3">
                        <h5 className="card-title">{props.title}</h5>
                        <p className="card-text">{props.price}</p>
                        <Link to='/realme'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                        <a href="#" className="btn btn-dark w-100 mt-1" onClick={() => addItem(props.item)}>Add to cart</a>
                    </div>
                </div>
                <div className='row'>
                    <center><h2> Best Mobile Under 20,000-30,000</h2></center>
                    <div className="card border-dark" style={{ width: "15rem" }}>
                        <img src="" className="card-img-top" alt="..."></img>
                        <div className="card-body  mb-3">
                            <h5 className="card-title">{props.title}</h5>
                            <p className="card-text">{props.price}</p>
                            <Link to='Nord'><a href="#" className="btn btn-dark w-100">Order Now</a></Link>
                            <a href="#" className="btn btn-dark w-100 mt-1 " onClick={() => addItem(props.item)}>Add to cart</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}
