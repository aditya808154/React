import { useReducer } from 'react'
import './App.css'

const emptyData={
    name:'',
    password:'',
    email:'',
    city:'',
    address:''
}
const reducer=(data,action)=>{
    // console.log(data,action);
    return {...data,[action.type]:action.val}
    
}
function UseReducer() {
  const [state,dispatch]=useReducer(reducer,emptyData)
  console.log(state);
  
  return (
    <>
    <div className='main'>

      <h1>Reducer State</h1>
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'name'})} placeholder='Enter Name' /><br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'password'})} placeholder='Enter Password' /><br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'email'})} placeholder='Enter Email' /><br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'city'})} placeholder='Enter City' /><br /><br />
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'address'})} placeholder='Enter Address' /><br /><br />
      <button onClick={()=>console.log(state)}>Add Data</button>
    </div>
    <div>
        <ul>
            <li>Name:-{state.name}</li>
            <li>Password:-{state.password}</li>
            <li>Email:-{state.email}</li>
            <li>City:-{state.city}</li>
            <li>Address:-{state.address}</li>
        </ul>
    </div>
    </>
  )
}

export default UseReducer
