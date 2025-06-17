import React,{useState,useEffect} from 'react'
import Navbar_Admin from './Navbar_Admin'
import { useNavigate } from 'react-router-dom';
import './A_Company.css';


const A_Company = () => {
  const [selectedRounds, setSelectedRounds] = useState([]);
  const [roundCount, setRoundCount] = useState(0);
  const [companyName, setCompanyName] = useState('');
  const [profile , setProfile] = useState('');
  const [ packages , setPackages] = useState('');
  const [ assessmentDate , setAssessmentDate] = useState('');
  const [ jobDetail ,setJobDetail ] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState('');
  const navigate = useNavigate();

  const submitButton = () =>{
    
    console.log("The Data is Ready");
    const type = "Admin" ;
    const data1 = {
      type,
      companyName,
      profile,
      packages,
      assessmentDate,
      roundCount,
      selectedRounds,
      jobDetail,
      selectedDomain,
    };
    
      const socket = new WebSocket('ws://localhost:3000');
  
      socket.onopen = () => {
        console.log('✅ WebSocket connection established of A_Company page');
        socket.send(JSON.stringify({ data: data1 }));
      };
  
      socket.onmessage = (event) => {
        const serverData = JSON.parse(event.data);
        console.log('📩 Message from server:', serverData.data);
    
        if(serverData?.data?.type == "Admin"){
          console.log("the data");
       
        
          navigate('/a_Announcement');
        }
      };
  
      socket.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
      };
  
      socket.onclose = () => {
        console.log('🚫 WebSocket connection closed');
      };
  
      return () => {
        socket.close();
      };
    
  }

  const Createjoblist = () =>{
    console.log("The Data is ", selectedRounds,roundCount,companyName,profile,packages,assessmentDate,jobDetail,selectedDomain);
    const data = {
      companyName,
      profile,
      packages,
      assessmentDate,
      roundCount,
      selectedRounds,
      jobDetail,
      selectedDomain,
    };
    setSubmittedData(data);
  }

  const handleRoundChange = (e) => {
  const count = parseInt(e.target.value) || 0;
  setRoundCount(count);
  setSelectedRounds(Array(count).fill(""));
  };
  const handleSelectChange = (index, value) => {
  const updated = [...selectedRounds];
  updated[index] = value;
  setSelectedRounds(updated);
  };
  return (
    <>
    <Navbar_Admin/>
<div className='Section'>
  <div className="formbox">
    
    <label>Company Name:-</label>
    <input type="text" placeholder='Name of Company' value={companyName} onChange={(e)=>setCompanyName(e.target.value)}></input><br/>
    <p><label><input type="radio" name="Domain" value="Job" checked={selectedDomain === "Job"}onChange={(e) => setSelectedDomain(e.target.value)}/>Job</label>
    <label><input  type="radio" name="Domain" value="internship" checked={selectedDomain === "internship"} onChange={(e) => setSelectedDomain(e.target.value)}/>internship</label></p><br/>
    <label> profile:-</label>
    <input type="text" placeholder = 'job profile' value={profile} onChange={(e)=>setProfile(e.target.value)}></input><br/>
    <label>Package</label>
    <input type="text" placeholder='Salary package' value={packages} onChange={(e)=>setPackages(e.target.value)}></input><br/>
    <label>Date of assessment</label>
    <input type="date" placeholder='Date of assessement' value={assessmentDate} onChange={(e)=>setAssessmentDate(e.target.value)}></input><br/>
    <label>Over all round</label>
    <input type="number"  value={roundCount} onChange={handleRoundChange}></input><br/>
    <label>Round :-</label>
    {selectedRounds.map((selected, index) => (
    <div key={index}>
    <label>Round {index + 1}:</label>
    <select value={selected} onChange={(e) => handleSelectChange(index, e.target.value)}>
                <option value="">--Select--</option>
                <option value="Aptitude">Aptitude</option>
                <option value="Technical">Technical</option>
                <option value="Interview">Interview</option>
     </select><br />
            
     </div>    ))}<br/>
    <label>Skills required</label><br/>
    <textarea className="textbox" placeholder='job details' value={jobDetail} onChange={(e)=>setJobDetail(e.target.value)}></textarea><br/>

    <button className="SubmitButton"  onClick={Createjoblist}>Submit</button>
  </div>
  {submittedData && (
  <div className="submitted-info">
    <h3>Submitted Job Details:</h3>
    <p><strong>Company Name:</strong> {submittedData.companyName}</p>
    <p><strong>type of hiring</strong>{submittedData.selectedDomain}</p>
    <p><strong>Job Profile:</strong> {submittedData.profile}</p>
    <p><strong>Package:</strong> {submittedData.packages}</p>
    <p><strong>Assessment Date:</strong> {submittedData.assessmentDate}</p>
    <p><strong>Total Rounds:</strong> {submittedData.roundCount}</p>
    <p><strong>Rounds:</strong> {submittedData.selectedRounds.join(', ')}</p>
    <p><strong>Skills Required:</strong> {submittedData.jobDetail}</p>
    <button className="SubmitButton"  onClick={submitButton}>Submit</button>
    <button className="SubmitButton">Generate Link</button>

  </div>)}
</div>
    </>
  )
}

export default A_Company