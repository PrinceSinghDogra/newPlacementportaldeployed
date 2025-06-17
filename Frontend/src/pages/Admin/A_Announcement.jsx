import React from 'react';
import Navbar_Admin from './Navbar_Admin';
import {useEffect, useRef , useState} from 'react' ;
import axios from 'axios';
import "./A_Announcement.css";
const A_Announcement = () => {
  const socketRef = useRef(null);
  const [message , setMessage] = useState('');
  const [companies, setCompanies] = useState([]);
  const Deletebutton = async (element)=>{
    try {
      await axios.delete(`http://localhost:3000/application/${element}`);
      setCompanies(companies.filter(company => company._id !== element));
      alert("Deleted Successfully ");
    } catch (error) {
      console.error('Error deleting company:', error);
      alert("Failed to delete ");
    }
    }
  useEffect( () =>{
   var userdata = async ()=>{
    try{
    var response = await axios.get("http://localhost:3000/application")
    console.log("response is " , response.data);
    setCompanies(response.data);
    }
    catch(e){
      console.log("the error is ",e)
    }
  }
   
  socketRef.current = new WebSocket('ws://localhost:3000');
    socketRef.current.onmessage  = (event)=>{
      // const data = JSON.parse(event.data);
      
      console.log("data is : ", event.data);
    };
   userdata();
  })
  return (
    <>
    <Navbar_Admin/>
    <div className="Section">
    {companies.length > 0 ? (
          companies.map((company, index) => (
            <div className="company-box" key={company._id || index}>
              <center><h2>{company.companyName}</h2></center>
              <p><strong>type of hiring:</strong>{company.selectedDomain}</p>
              <p><strong>Profile:</strong> {company.profile}</p>
              <p><strong>Package:</strong> {company.packages}</p>
              <p><strong>Assessment Date:</strong> {company.assessmentDate}</p>
              <p><strong>Rounds:</strong> {company.selectedRounds?.join(', ')}</p>
              <p><strong>Job Detail:</strong> {company.jobDetail}</p>
             <button onClick={() => Deletebutton(company._id) }>Delete</button>
            </div>
            
          )
         )
        ) : (
          <p>Loading company announcements...</p>
        )}
    </div>
    </>
  )
}

export default A_Announcement