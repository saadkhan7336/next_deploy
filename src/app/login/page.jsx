"use client";
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { auth } from '../config/config';
import { useRouter } from 'next/navigation';

export default function page() {

    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('') 
    const router=useRouter()

const handleLogin=async(e)=>{
    e.preventDefault();
    try{
        await signInWithEmailAndPassword(auth,email,password);
        router.push('/home')
    }catch(error){
        alert(error.message);
    }
};
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
