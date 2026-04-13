import React, { useState,useEffect } from 'react'
import axios from 'axios';
import './Head.css';

export default function Add() 
{
    const[name,setname]=useState('');
    const[email,setemail]=useState('');
    const[telphone,settelphone]=useState('');
    const[password,setpassword]=useState('');
function send(){
    const data={
        Name:name,
        Email:email,
        Telphone:telphone,
        Password:password,
    }
    axios.post('https://66c762af732bf1b79fa65c64.mockapi.io/login/login',data)
    .then()
    .catch(err=>console.log(err))
    window.location.reload()
  
}
const[view,setview]=useState([]);
useEffect(
    ()=>{
        axios.get('https://66c762af732bf1b79fa65c64.mockapi.io/login/login')
        .then(res=>setview(res.data))
        .catch(err=> console.log(err))
    }
)
  return (
    <div className='loginform'>
        
        <h4>Login Page</h4>
        
        <div className='container p-5'>
        <div className='m-5 d-flex justify-content-center '>
            <div>
                <center>
               <img src='https://t4.ftcdn.net/jpg/02/59/38/43/240_F_259384390_LZjy7LNM3zeLSXMILA0NphvmOzUQXSuj.jpg' height={150} width={150 }></img>
               </center>
                <input type='text' className='form-control m-3' placeholder='Name' autoComplete='on' value={name} onChange={(e)=>setname(e.target.value)} ></input>
                <input type='email' className='form-control m-3' placeholder='Email' autoComplete='on' value={email} onChange={(e)=>setemail(e.target.value)} ></input>
                <input type='tel' className='form-control m-3' placeholder='Phone number'  autoComplete='on'value={telphone} onChange={(e)=>settelphone(e.target.value)}></input>
                <input type='password' className='form-control m-3' placeholder='password' autoComplete='on' value={password} onChange={(e)=>setpassword(e.target.value)}></input>
              <button className='btn btn-info m-3 w-100' onClick={send} >Add</button>
           </div>
        </div>
    </div>
    </div>
    )
  }
    