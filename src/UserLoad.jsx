import React, { useReducer, useState } from 'react'
const emptyData={
    name:'',
    email:'',
    password:'',
    city:''
}
const reducer=(data,action)=>{
    return {...data,[action.type]:action.val}
}
function UserLoad() {
    const [state,setdata]=useReducer(reducer,emptyData);
    const[submit,setSubmit]=useState(emptyData)
    const handleData=()=>{
        console.log(state);
        alert("Submit Data successfully..")
        setSubmit(state)
        
        
    }
  return (
    <>
  
    <div style={{background:'gray',color:'wheat',border:'5px solid wheat',borderRadius:'10px',padding:'20px',width:'300px',marginLeft:'30%'}}>
        <h1>Form Data</h1>
        <div className='heading' style={{background:'gray',color:'wheat',border:'5px solid wheat',borderRadius:'10px',padding:'20px'}}>
            <input className='input' type="text" onChange={(event)=>setdata({val:event.target.value,type:'name'})} placeholder='Enter Name' /><br /><br />
            <input className='input' type="text" onChange={(event)=>setdata({val:event.target.value,type:'email'})} placeholder='Enter email' /><br /><br />
            <input className='input' type="text" onChange={(event)=>setdata({val:event.target.value,type:'password'})} placeholder='Enter password' /><br /><br />
            <input className='input' type="text" onChange={(event)=>setdata({val:event.target.value,type:'city'})} placeholder='Enter city' /><br /><br />
            <button onClick={handleData}>Add User</button>

        </div>
        <br />
        <br />
        <br />
        <div className='display'>

            <p>Name:-{submit.name}</p>
            <p>Email:-{submit.email}</p>
            <p>password:-{submit.password}</p>
            <p>City:-{submit.city}</p>


        </div>


    </div>
    
        <marquee><h1 className='style'>Nageshwar Prajapati</h1></marquee>
      </>
  )
}

export default UserLoad