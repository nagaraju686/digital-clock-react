// import { useState, useEffect } from "react";

// const App=()=>{// this is the functional component
// let [dt,setDt]=useState(new Date())// dt is current daete and time store=and setdt is the update the time and date and =new date() is used to 
// let upddt=()=>{
//   setDt(new Date)
// }
// useEffect(()=>{
//   let iid=setInterval(upddt,1000)
//   return()=>{
//     clearInterval(iid) // STOP THE INTERVAL TIMER
//   }
// },[])
// return(
//   <div>{dt.toLocalTimeString()}</div>
// )
// }
// export default App
// import { useState, useEffect } from "react"
// const App=()=>{ 
// let [dt,setDt]=useState(new Date())
// let upddt=()=>{
//   setDt(new Date())
// }
// useEffect(()=>{
//   let iid=setInterval(upddt,1000)
//   return ()=>{
//     clearInterval(iid)
//   }

// },[])
// return(
//   // <div>{dt.toLocalTimeString()}</div>
//   <div>{dt.toLocaleTimeString()}</div>
// )
// }
// export default App
import { useState, useEffect } from "react"
const App=()=>{
let [dt,setdt]=useState(new Date())
let upddt=()=>{
  setdt(new Date())
}
useEffect(()=>{
  let iid=setInterval(upddt,1000)
  return()=>{
    clearInterval(iid)
  }
},[])
return( <div>
    <div>{dt.toLocaleDateString()}</div>
<div>{dt.toLocaleTimeString()}</div>
<div>{dt.toLocaleString()}</div>
  <div>{dt.toLocaleDateString()}</div>
  </div>

)
}
export default App

