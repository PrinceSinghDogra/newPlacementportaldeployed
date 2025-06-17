import { useState } from 'react';
import React,{useEffect} from 'react'
import Navbar_Student from './Navbar_Student'
import  axios from 'axios';

const JobListing =  () => {
  const [companyDetail, setCompanyDetail] = useState([]);
 
  useEffect(()=>{
    const jobdetail = async ()=>{
    const response =  await axios.get("http://localhost:3000/joblisting");
    var message1 = JSON.stringify(response.data.message);
    setCompanyDetail(response.data.message);
    console.log("The message1 is ",message1);
    console.log("response data of company", response.data.message);
    console.log("The data of commpanydetail", companyDetail);
    }
    jobdetail()
  },[])
  const applyNow = async (company)=>{
    const data = JSON.parse(localStorage.getItem("data1"));
    console.log("The data1 is ",data);
    const {firstName, lastName, uid, phoneNumber, adminCode, email, userType, department, password , confirmPassword} = data;
    const {companyName , selectedDomain , profile , packages , assessmentDate , selectedRounds , jobDetail } =  company;
    const totaldata = {firstName, lastName, uid, phoneNumber, adminCode, email, userType, department, password , confirmPassword,companyName , selectedDomain , profile , packages , assessmentDate , selectedRounds , jobDetail};
    const response = await axios.post("http://localhost:3000/applynowjob",totaldata);
    console.log("The overall data is .", totaldata);
    if(response.data.message == "The data is saved"){
     alert ("you had applied it properly");
    }else{
     if(response.data.message == "you had applied in this comapny before"){
       alert("you had applied in this comapny before")
     }else{
     alert("you had not apply yet their are some issues.");
     }
    }
}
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
              <center><button onClick={() => applyNow(company) }>Apply Now</button></center>
            </div>
        ))
      }
    </div>
    </>
  )
}

export default JobListing