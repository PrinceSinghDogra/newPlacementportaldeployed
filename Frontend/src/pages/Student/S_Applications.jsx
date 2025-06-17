import React from 'react'
import Navbar_Student from './Navbar_Student'
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const S_Applications = () => {
  const [companyDetail, setCompanyDetail] = useState([]);
  useEffect(() => {
    const jobdetail = async () => {
      const data = JSON.parse(localStorage.getItem("data1"));
      console.log("The data is ", data);
      
      try {
        const response = await axios.post("http://localhost:3000/application1", data);
        setCompanyDetail(response.data.message);
        console.log("The message1 is ", response.data.message);
        console.log("Response data of company: ", response.data.message);
        console.log("The data of companyDetail: ", response.data.message);
      } catch (error) {
        console.error("Error fetching job details: ", error);
      }
    };
  
    jobdetail();
  }, []);
  return (
    <>
    <Navbar_Student/>
    <div>
    {
        companyDetail.length > 0 && companyDetail.map((company , index)=>(
            <div className="company-box" key={company._id || index}>
              <center><h2>{company.companyName}</h2></center>
              <p><strong>type of hiring:</strong>{company.selectedDomain}</p>
              <p><strong>Profile:</strong> {company.profile}</p>
              <p><strong>Package:</strong> {company.packages}</p>
              <p><strong>Assessment Date:</strong> {company.assessmentDate}</p>
              <p><strong>Rounds:</strong> {company.selectedRounds?.join(', ')}</p>
              <p><strong>Job Detail:</strong> {company.jobDetail}</p>
              
            </div>
        ))
      }
    </div>
    </>
  )
}

export default S_Applications