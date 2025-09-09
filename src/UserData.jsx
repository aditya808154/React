import React, { useReducer } from 'react'

const emptyData={
    name:'',
    email:'',
    password:''
}
const reducer=(data,action)=>{
    // console.log(data,action);
    return{...data,[action.type]:action.val}
    
}



function UserData() {
    const [state,setState]=useReducer(reducer,emptyData)
    const handleData=()=>{
        console.log(state);
        alert("Submit Data successfully..")
        setSubmit(state)
        
        
    }
  return (
    <div>
        <h1>Form Input</h1>
        <input type="text" placeholder='Enter the name' onChange={(event)=>setState({val:event.target.value,type:'name'})} /><br /><br />
        <input type="text" placeholder='Enter the email' onChange={(event)=>setState({val:event.target.value,type:'email'})} /><br /><br />
        <input type="text" placeholder='Enter the password' onChange={(event)=>setState({val:event.target.value,type:'password'})} /><br /><br />
        <button onClick={handleData}>Add User</button>
        <p>Name:{state.name}</p>
        <p>Email:{state.email}</p>
        <p>password:{state.password}</p>
    </div>
  )
}

export default UserData