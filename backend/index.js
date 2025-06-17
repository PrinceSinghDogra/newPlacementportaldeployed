const express = require('express');
const http = require('http');
const bodyParser = require('body-parser');
const fs = require('fs');
const mongoose = require('mongoose');
const WebSocket = require('ws');
const cors = require('cors'); // Import CORS
const app = express();
const port = 3000;

app.use(cors());

app.use(bodyParser.json());
 
const server= http.createServer (app);
const wss = new WebSocket.Server({server});

mongoose.connect('mongodb+srv://PrinceSinghDogra:1234@authdb.dj94yhv.mongodb.net/princesinghdogra100').then(()=>{
    console.log("The database is connected");
    }).catch((error)=>{
    console.log("The database is not connected",error)    
    });

    const studentdetail = new mongoose.Schema({
        uid:{
         type:String,
         required:true,
        },
        firstName:{
         type:String,
         required:true,
        },
        lastName:{
         type:String,
         required:true,
        },
        email:{
         type:String,
         required:true,
        },
        
        phoneNumber:{
         type:String,
         required:true,
        },
        department:{
         type:String,
         required:true,
        },
        password:{
         type:String,
         required:true,
        },
        confirmPassword:{
         type:String,
         required:true,
        },
        userType:{
         type:String,
         required:true,
        } ,  
     })

     const admindetail = new mongoose.Schema({
        uid:{
         type:String,
         required:true,
        },
        firstName:{
         type:String,
         required:true,
        },
        lastName:{
         type:String,
         required:true,
        },
        email:{
         type:String,
         required:true,
        },
        adminCode:{
         type:String,
         required:true,
        },
        phoneNumber:{
         type:String,
         required:true,
        },
        department:{
         type:String,
         
        },
        password:{
         type:String,
         required:true,
        },
        confirmPassword:{
         type:String,
         required:true,
        },
        userType:{
         type:String,
         required:true,
        } ,  
     })
    //  companyName,
    //  profile,
    //  packages,
    //  assessmentDate,
    //  roundCount,
    //  selectedRounds,
    //  jobDetail
     const companydetail = new mongoose.Schema({
        companyName:{
            type:String,
            required:true,
        },
        selectedDomain:{
        type:String,
        required:true,
        },
        profile:{
            type:String,
            required:true,
        },
        packages:{
            type:String,
            required:true,
        },
        assessmentDate:{
            type:String,
            required:true,
        },
        roundCount:{
            type:Number,
            required:true,
        },
        selectedRounds :{
            type:Array,
            required:true,
        },
        jobDetail :{
            type: String,
            required:true,
        },

     })
     const studentSchema = new mongoose.Schema({
        fullName: String,
        email: String,
        phone: String,
        linkedin: String,
        github: String,
        skills: String,
        professionalSummary: String,
        educationEntries: [{
          degree: String,
          branch: String,
          school: String,
          graduationDate: String
        }],
        projectEntries: [{
          title: String,
          description: String,
          technologies: String,
          link: String
        }],
        hasWorkExperience: String, 
        experienceEntries: [{
          jobTitle: String,
          company: String,
          jobDescription: String,
          joiningDate: String,
          endDate: String,
          currentlyWorking: Boolean
        }],
        resumePreview: String, 
      }, { timestamps: true });
      const jobstudentdetail = new mongoose.Schema({
        uid:{
            type:String,
            required:true,
           },
           firstName:{
            type:String,
            required:true,
           },
           lastName:{
            type:String,
            required:true,
           },
           email:{
            type:String,
            required:true,
           },
           
           phoneNumber:{
            type:String,
            required:true,
           },
           department:{
            type:String,
            required:true,
           },
           password:{
            type:String,
            required:true,
           },
           confirmPassword:{
            type:String,
            required:true,
           },
           userType:{
            type:String,
            required:true,
           } ,  
        companyName:{
            type:String,
            required:true,
        },
        selectedDomain:{
        type:String,
        required:true,
        },
        profile:{
            type:String,
            required:true,
        },
        packages:{
            type:String,
            required:true,
        },
        assessmentDate:{
            type:String,
            required:true,
        },
        roundCount:{
            type:Number,
            
        },
        selectedRounds :{
            type:Array,
            required:true,
        },
        jobDetail :{
            type: String,
            required:true,
        },
         
      
      }, { timestamps: true })

     const studentdata = mongoose.model("studentdetail",studentdetail);
     const admindata = mongoose.model("admindetail",admindetail);
     const companydata = mongoose.model("companydetail",companydetail);
     const studentprofiledata = mongoose.model("StudentProfile", studentSchema);
     const jobstudentdata = mongoose.model("jobstudentdetail",jobstudentdetail);
     try{
        wss.on('connection', (ws) => {
            console.log("The web socket connection is established.")
            ws.send(JSON.stringify({data:"ye data backend se aiya hai"}));
            ws.on('message',(message) => {
                const message1 = JSON.parse(message);
                console.log("Recieved", message1);
                console.log("the data is ", message1.data);
                const response =  message1.data ;
                if(message1.data.type == "Admin"){
                    const companyDetail = new companydata(response);
                    companyDetail.save().then(()=>{
                    console.log("The data is saved");
                    ws.send(JSON.stringify({ message: "Company data saved", data: response }));
                })
                // ws.send(`Echo:${message}`);

            } })
            ws.on('close',()=>{
                console.log("The web socket is closed.");
            })
        })}catch(e){
            console.log("the error of websocket is.", e)
        }
app.get('/', (req, res) => {
    res.send('Welcome to the CU Campus Portal API');
});

// Read data from `data.json`
const readData = () => {
    const data = fs.readFileSync('data.json');
    return JSON.parse(data);
};

// Write data to `data.json`
const writeData = (data) => {
    fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
};

// Register route
app.post('/register', (req, res) => {
    const { uid, firstName, lastName, email, phoneNumber,adminCode , department, password, confirmPassword, userType } = req.body;

    // Validate password match
    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match" });
    }
    if( adminCode == "5974"){
        const response = req.body;
        console.log("The response data we got is",response);
        const adminstudent = new admindata(response);
        adminstudent.save().then(()=>{
        console.log("The data is saved")
     }).catch((e)=>{
        console.log("The data is not saved",e);
     })
        res.status(200).json({ message: "Registration successful" });
    }else
    // const data = readData();
    // const userArray = userType === "Student" ? data.students : data.admins;

    // // Check if UID already exists
    // const userExists = userArray.find(user => user.uid === uid);
    // if (userExists) {
    //     return res.status(400).json({ message: "UID already exists" });
    // }

    // // Add new user to appropriate array
    // userArray.push({
    //     uid,
    //     firstName,
    //     lastName,
    //     email,
    //     phoneNumber,
    //     department,
    //     password
    // });

    // writeData(data);
    {const response = req.body;
    console.log("The response data we got is",response);
    const student = new studentdata(response);
    student.save().then(()=>{
    console.log("The data is saved")
 }).catch((e)=>{
    console.log("The data is not saved",e);
 })
    res.status(200).json({ message: "Registration successful" });}
});

// Login route
app.post('/login', async  (req, res) => {
    const { uid, password, userType } = req.body;
    console.log(req.body);
    if(userType == "admin"){
        try{var  user = await admindata.findOne({uid:uid,
            password:password, userType:userType});
            console.log("user output",user._id);
            res.status(200).json({ message: "Login successful", user: user });
             }catch(e){
                console.log("the error is ",e)
            } 
          
    }
    else{
    try{var  user = await studentdata.findOne({uid:uid,
        password:password, userType:userType});
        console.log("user output",user._id);
        res.status(200).json({ message: "Login successful", user: user });
         }catch(e){
            console.log("the error is ",e)
        }
    
    // const data = readData();
    // const userArray = userType === "Student" ? data.students : data.admins;

    // // Find user by UID and password
    // const user = userArray.find(user => user.uid === uid && user.password === password);
    // if (!user) {
    //     return res.status(401).json({ message: "Invalid credentials" });
    // }
   console.log("the user is ", user._id);}
   
});
app.get('/application' , async(req,res)=>{
    try {
        const response = await companydata.find({});
        console.log(" Company data fetched:", response);
        res.status(200).json(response);
      } catch (error) {
        console.error(" Error fetching company data:", error);
        res.status(500).json({ message: "Internal Server Error", error });
      }
    
})
app.delete('/application/:id', async (req, res) => {
    try {
      const id = req.params.id;
      await companydata.findByIdAndDelete(id);
      res.status(200).send({ message: 'Company deleted successfully' });
    } catch (err) {
      res.status(500).send({ message: 'Error deleting company', error: err });
    }
  });
  app.post('/logoutadmin', async(req,res)=>{
    console.log(req.body);
    const {userID , password} = req.body;
    try{
      const condition = await admindata.find({uid:userID,password:password})
      if(condition == true){
        res.status(200).send({message:"detected"});
      }
    }catch(e){
        console.log("The error is ", e)
    }
  })
  app.get('/joblisting', async(req,res) =>{
    console.log("The response is ", req.body);
    try{
     const condition = await companydata.find({selectedDomain:"Job"});
     console.log("The data is ",condition);
     res.status(200).json({message:condition});
    }catch(e){
        console.log("The error is " , e)
    }
  })
  app.get('/internshipdetail',async(req,res) =>{
    console.log(req.body);
    try{
        const condition = await companydata.find({selectedDomain:"internship"});
        console.log("The data of Internship are",condition);
        res.status(200).json({message:condition});
    }catch(e){
        console.log("The error is ", e);
    }
  })
  app.get('/companydetail', async(req,res)=>{
    console.log(req.body);
    try{
        const condition = await companydata.find();
        console.log("The data of companies are",condition);
        res.status(200).json({message:condition});
    }catch(e){
        console.log("The error is ", e);
    }
  })
  app.post('/logoutbutton1', async(req,res)=>{
    console.log(req.body);
    const {userID,password} = req.body;
    try{
        const condition = await studentdata.find({uid:userID,password:password});
        console.log("The data of condition is:", condition);
            res.status(200).json({message:"confirmed"});
        
    }catch(e){
        console.log("The error is ",e);
    }
  })
  app.post('/submitresume', async(req,res)=>{
    console.log("The data that we get is ", req.body);
    const {fullName , email,  phone, linkedin, github,skills,professionalSummary , educationEntries , projectEntries ,hasWorkExperience, experienceEntries} = req.body;
    const data = {fullName , email,  phone, linkedin, github,skills,professionalSummary , educationEntries , projectEntries ,hasWorkExperience, experienceEntries};
    // const response = req.body;
    // console.log("The response data we got is",response);
    // const adminstudent = new admindata(response);
    // adminstudent.save().then(()=>{
    // console.log("The data is saved")
    await studentprofiledata.findOne({email:email}).then( async (existinguser)=>{
        if(existinguser){

        console.log("the credential already exist");
        const updatedData = await studentprofiledata.findOneAndUpdate(email, data, { new: true });
        console.log(updatedData);
        res.status(200).json({message:updatedData});
    }
  else{
    const profiledata = new studentprofiledata(data);
   try{ profiledata.save().then(()=>{
        console.log("The data is saved.");
        res.status(200).json({message:data});
    })}catch(e){
        console.log("The error is ",e);
    }}
  })})
  app.post('/applynow', async(req,res)=>{
    console.log(req.body);
    const {firstName, lastName,uid,phoneNumber,email,userType,department,password,confirmPassword, companyName,selectedDomain, profile, packages, assessmentDate, selectedRounds,  jobDetail} = req.body;
    const data = {firstName, lastName,uid,phoneNumber,email,userType,department,password,confirmPassword, companyName,selectedDomain, profile, packages, assessmentDate, selectedRounds,  jobDetail};
    const  jobstudentdetail = new jobstudentdata(data); 
    await jobstudentdata.findOne({email:email,companyName:companyName,selectedDomain:selectedDomain}).then( async (existinguser)=>{
        if(existinguser){

        console.log("the credential already exist");
        
        res.status(200).json({message:"you had applied in this comapny before"});
    }
  else{
  
   try{ jobstudentdetail.save().then(()=>{
        res.status(200).json({message:"The data is saved"}); 
    }
    )  }catch(e){
        console.log("The data is not  saved", e)
        res.status(400).json({message:"The data is not saved"});
    }    
}
  })})
  app.post('/applynowjob', async(req,res)=>{
    console.log(req.body);
    const {firstName, lastName,uid,phoneNumber,email,userType,department,password,confirmPassword, companyName,selectedDomain, profile, packages, assessmentDate, selectedRounds,  jobDetail} = req.body;
    const data = {firstName, lastName,uid,phoneNumber,email,userType,department,password,confirmPassword, companyName,selectedDomain, profile, packages, assessmentDate, selectedRounds,  jobDetail};
    const  newjobstudentdetail = new jobstudentdata(data); 
    await jobstudentdata.findOne({email:email,companyName:companyName,selectedDomain:selectedDomain}).then( async (existinguser)=>{
        if(existinguser){

        console.log("the credential already exist");
        
        res.status(200).json({message:"you had applied in this comapny before"});
    }
  else{
  
   try{ newjobstudentdetail.save().then(()=>{
        res.status(200).json({message:"The data is saved"}); 
    }
    )  }catch(e){
        console.log("The data is not  saved", e)
        res.status(400).json({message:"The data is not saved"});
    }    
}
  })})
//   app.post('/application1',async(req,res)=>{
//     console.log("The response from frontend is ",req.body);
//     const {firstName, lastName,uid,phoneNumber,email,userType,department,password,confirmPassword} = req.body;
//     await jobstudentdata.find({email:email,uid:uid}).then( async (existinguser)=>{
//         if(existinguser){

//         console.log("the credential already exist");
        
//         res.status(200).json({message:existinguser});
//     }
//   })})
app.post('/application1', async (req, res) => {
    console.log("The response from frontend is ", req.body);
    const { email, uid } = req.body;
  
    try {
      const existingUser = await jobstudentdata.find({ email:email, uid:uid});
  
      if (existingUser.length > 0) {
        console.log("The credentials already exist");
        return res.status(200).json({ message: existingUser });
      } else {
        return res.status(404).json({ message: "No user found" });
      }
    } catch (error) {
      console.error("Error in /application1 route:", error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  });
  app.get('/appliedjob', async(req,res)=>{
    console.log("req.body",req.body);
    try{
      const resp = await companydata.find();
  
      console.log("The response is -",resp);
      res.status(200).json({message:resp})
    }catch(e){
      console.log("error is", e);
      res.status(500).json({message:"Their is an error"});
    }


  })
  app.post('/applier',async(req,res)=>{
    console.log("The data is ", req.body);
    const {companyName,selectedDomain} = req.body;
    console.log("selectedomain",selectedDomain);
    try{const response = await jobstudentdata.find({companyName:companyName,selectedDomain:selectedDomain});
    console.log("The response is ", response);
    res.status(200).json({message:response})}
    catch(e){
      console.log("The error is ", e);
      res.status(500).json({message:e});
    }
  })
// Start server
server.listen(port, () => { 
    console.log(`Server running on port ${port}`);
});
