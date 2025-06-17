import React from 'react'
import Navbar_Student from './Navbar_Student';
import { useEffect, useState } from 'react';
import axios from 'axios';

const S_Announcements = () => {
  const [companyDetail, setCompanyDetail] = useState([]);
  useEffect (()=>{
    const companydata = async()=>{
     const response = await axios.get("http://localhost:3000/companydetail");
     console.log("The data is ", response.data.message);
     setCompanyDetail(response.data.message);
    }
    companydata();
  })
  return (
    <>
    <Navbar_Student/>
    <div>
    {companyDetail.length > 0 ? (
          companyDetail.map((company, index) => (
            <div className="company-box" key={company._id || index}>
              <center><h2>{company.companyName}</h2></center>
              <p><strong>type of hiring:</strong>{company.selectedDomain}</p>
              <p><strong>Profile:</strong> {company.profile}</p>
              <p><strong>Package:</strong> {company.packages}</p>
              <p><strong>Assessment Date:</strong> {company.assessmentDate}</p>
              <p><strong>Rounds:</strong> {company.selectedRounds?.join(', ')}</p>
              <p><strong>Job Detail:</strong> {company.jobDetail}</p>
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

export default S_Announcements