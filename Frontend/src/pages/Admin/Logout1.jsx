import React ,{useState}from 'react'
import Navbar_Admin from './Navbar_Admin'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Logout1 = () => {
  const [userID,setUserID] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const logoutButton = 
    ()=>{
      const Data = {userID,password};
      const response = axios.post("http://localhost:3000/logoutadmin",Data);
      console.log("the response is " , response.data);
      if(response.data== "detected");
     { navigate('/Login');
     }
    }
  
  return (
    <>
    <Navbar_Admin/>
    <div>
      <label>UID</label>
      <input type="text" placeholder='User-ID' value={userID} onChange={(e)=>setUserID(e.target.value)}></input>
      <label>Password</label><br/>
      <input type="text" placeholder='password' value={password} onChange={(e)=> setPassword(e.target.value)}></input><br/>
      <button onClick={logoutButton}>log Out</button>
    </div>
    </>
  )
}

export default Logout1