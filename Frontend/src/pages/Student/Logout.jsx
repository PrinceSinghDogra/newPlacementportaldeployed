import React from 'react'
import Navbar_Student from './Navbar_Student'
import axios from 'axios';
import { useEffect , useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout =   () => {
  const [userID , setUserID] = useState("");
  const [password , setPassword] = useState("");
  const navigate = useNavigate();
  const logoutbutton = async ()=>{
      const data = {userID,password};
      const response = await axios.post("http://localhost:3000/logoutbutton1",data);
      console.log("The response is ", response);
      if(response.data.message === "confirmed"){
        navigate('/Login');
      }
  }
  return (
    <>
    <Navbar_Student/>
    
    <div><label>UseID:</label>
         <input type="text" value={userID} onChange={(e)=>setUserID(e.target.value)}></input><br/>
         <label>Password</label>
         <input type='text' value={password} onChange={(e)=>setPassword(e.target.value)}></input><br/>
         <button onClick={logoutbutton}>logout</button>
    </div>
    </>
  )
}

export default Logout