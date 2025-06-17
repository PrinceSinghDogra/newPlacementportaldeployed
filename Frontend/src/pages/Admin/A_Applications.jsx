import React,{useEffect} from 'react'
import Navbar_Admin from './Navbar_Admin'
import { useState } from 'react';
import "./A_Applications.css";
import axios from 'axios';


const A_Applications = () => {
  const [totalCompany , setTotalCompany ] = useState([]);
  const [jobstudentdetail , setJobStudentDetail] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);
  useEffect(  ()=>{
    const data = async()=>{
      try{
    const resp = await axios.get("http://localhost:3000/appliedjob");
    console.log("The company data is=",resp);
    console.log("resposnse is" , resp.data.message);
    setTotalCompany(resp.data.message);
    
    }catch(e){
      console.log("The error is ",e);
    }
  }
  data()
  },[])
  const Applier = async (companyName, selectedDomain) => {
    const data = { companyName, selectedDomain };
    console.log(companyName, selectedDomain )
    try {
      const response = await axios.post("http://localhost:3000/applier", data);
      console.log("The total Applied students are:", response.data.message);
      setJobStudentDetail(response.data.message);
      const fullName = response.data.message.firstName + response.data.message.lastName;
      console.log(fullName); // set student list
      setActiveCompany(companyName);
      
    } catch (e) {
      console.log("The error is ", e);
    }
  };
  // useEffect(() => {
  //   const socket = new WebSocket('ws://localhost:3000');

  //   socket.onopen = () => {
  //     console.log('✅ WebSocket connection established');
  //     socket.send("Hello from client 👋");
  //   };

  //   socket.onmessage = (event) => {
  //     console.log('📩 Message from server:', event.data);
  //   };

  //   socket.onerror = (error) => {
  //     console.error('❌ WebSocket error:', error);
  //   };

  //   socket.onclose = () => {
  //     console.log('🚫 WebSocket connection closed');
  //   };

  //   return () => {
  //     socket.close();
  //   };
  // }, []);

 
  return (
    <>
    <Navbar_Admin/>
   {totalCompany.length > 0 ? (
  totalCompany.map((company, index) => (
    <div className="company-box" key={company._id || index}>
      <center><h2>{company.companyName}</h2></center>
      <p><strong>Type of Hiring:</strong> {company.selectedDomain}</p>
      <button onClick={() => Applier(company.companyName, company.selectedDomain)}>
        Applied Candidates
      </button>

      {/* Show students only if this company is active */}
      {activeCompany === company.companyName && jobstudentdetail.length > 0 && (
        <div className="student-list">
          {jobstudentdetail.map((jobstudent, index) => (
            <div className='student-box' key={jobstudent._id || index}>
              <p><strong>Name:</strong> {jobstudent.firstName} {jobstudent.lastName}</p>
              <p><strong>Email:</strong> {jobstudent.email}</p>
              {/* Add other fields you want */}
            </div>
          ))}
        </div>
      )}
    </div>
  ))
) : (
  <p>Loading company announcements...</p>
)}
    </>
  )
}

export default A_Applications