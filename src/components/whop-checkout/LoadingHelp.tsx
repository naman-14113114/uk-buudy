"use client";
import {useEffect,useState} from 'react';
export function LoadingHelp({waiting,href}:{waiting:boolean;href:string|null}){
 const [stalled,setStalled]=useState(false);
 useEffect(()=>{if(!waiting){setStalled(false);return;}const timer=setTimeout(()=>setStalled(true),20000);return()=>clearTimeout(timer);},[waiting]);
 if(!waiting||!stalled)return null;
 const action={display:'inline-flex',alignItems:'center',justifyContent:'center',padding:'12px 18px',borderRadius:24,border:'1px solid #3c2448',fontSize:14,fontWeight:600,textDecoration:'none',cursor:'pointer'};
 return <div role="status" style={{marginBottom:20,padding:18,border:'1px solid #d5c9b7',borderRadius:16,background:'#fbf6ee',color:'#3c2448'}}>
  <p style={{margin:'0 0 12px',fontSize:14,lineHeight:1.6}}>Payment fields are taking longer than expected. Reload checkout or try another browser.</p>
  <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
   <button type="button" style={{...action,background:'#fbf6ee',color:'#3c2448'}} onClick={()=>window.location.reload()}>Reload checkout</button>
   {href?<a href={href} style={{...action,background:'#3c2448',color:'#f7f1e8'}}>Continue on Whop</a>:null}
  </div>
 </div>;
}
