import { Suspense, use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UseReducer from './UseReducer'
import LazyLoading from './LazyLoading'
import UserLoad from './UserLoad'
import UserData from './UserData'

const url="https://dummyjson.com/users"

const fetchData=()=>fetch(url).then((res)=>res.json());
const userReso=fetchData()

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <UseReducer/> */}
      {/* <LazyLoading/> */}
      {/* <UserLoad/> */}
      {/* <UserData/> */}
      {/* <User/> */}
      <Suspense fallback={<p>Loading...</p>}><User userReso={userReso}/></Suspense>
    </>
  )
}

export default App


const User=({userReso})=>{
  // console.log(userReso);
  const userData=use(userReso)
  console.log(userData.users);
  
  
  return(
  <>
  <h1>List</h1>
  {
    userData?.users?.map((use)=>(
      <h2 key={use.id}>{use.firstName}</h2>
    ))
  }

  </>)
}
