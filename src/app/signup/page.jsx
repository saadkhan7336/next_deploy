"use client";
import React, { useState } from 'react'
import {createUserWithEmailAndPassword} from 'firebase/auth'
import { auth } from '../config/config';
export default function Signup() {
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")


const handleSignup=async(e)=>{
    e.preventDefault();
    try{
        await createUserWithEmailAndPassword(auth,email,password)
        alert("user signed up successfully")
        }catch(error){
            alert(error.message)
        }
}

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <input type='email'placeholder='E-mail'
         value={email} onChange={(e)=>setEmail(e.target.value)} />
         <br></br>
         <input type='password' placeholder='password' value={password} 
         onChange={(e)=>setPassword(e.target.value)}  />
         <br></br>
         <button type='submit'>Sign up</button>
      </form>
    </div>
  )
}
