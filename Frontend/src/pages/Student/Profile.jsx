import React from 'react';
import Navbar_Student from './Navbar_Student';
import { useNavigate } from 'react-router-dom';
import { useEffect , useState } from 'react';

const Profile = () => {
  const [student, setStudent] = useState('');

  useEffect(() => {
    const data = localStorage.getItem("StudentData");
    if (data) {
      setStudent(JSON.parse(data)); // parse the stored string to object
    }
  }, []);

  if (!student) return <p className="p-4 text-center">Loading profile...</p>;
  return (
    <>
    <Navbar_Student/>
    <div><div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
      <h1 className="text-3xl font-bold mb-4">{student.fullName}</h1>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Phone:</strong> {student.phone}</p>
      <p><strong>LinkedIn:</strong> <a className="text-blue-500" href={student.linkedin} target="_blank" rel="noreferrer">{student.linkedin}</a></p>
      <p><strong>GitHub:</strong> <a className="text-blue-500" href={student.github} target="_blank" rel="noreferrer">{student.github}</a></p>

      <hr className="my-4" />

      <h2 className="text-xl font-semibold">Professional Summary</h2>
      <p className="mb-4">{student.professionalSummary}</p>

      <h2 className="text-xl font-semibold">Skills</h2>
      <p className="mb-4">{student.skills}</p>

      <h2 className="text-xl font-semibold mt-4">Education</h2>
      {student.educationEntries.map((edu, idx) => (
        <div key={idx} className="mb-2">
          <p><strong>{edu.degree} ({edu.branch})</strong> - {edu.school}</p>
          <p>Graduation: {edu.graduationDate}</p>
        </div>
      ))}

      <h2 className="text-xl font-semibold mt-4">Projects</h2>
      {student.projectEntries.map((project, idx) => (
        <div key={idx} className="mb-2">
          <p><strong>{project.title}</strong></p>
          <p>{project.description}</p>
          <p><strong>Tech:</strong> {project.technologies}</p>
          <p><a href={project.link} target="_blank" rel="noreferrer" className="text-blue-500">Project Link</a></p>
        </div>
      ))}

      {student.hasWorkExperience === "yes" && (
        <>
          <h2 className="text-xl font-semibold mt-4">Work Experience</h2>
          {student.experienceEntries.map((exp, idx) => (
            <div key={idx} className="mb-2">
              <p><strong>{exp.jobTitle}</strong> at {exp.company}</p>
              <p>{exp.jobDescription}</p>
              <p>{exp.joiningDate} to {exp.currentlyWorking ? "Present" : exp.endDate}</p>
            </div>
          ))}
        </>
      )}
    </div></div>
    </>
  )
}

export default Profile