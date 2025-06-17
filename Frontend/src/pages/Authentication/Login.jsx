import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Lottie from 'react-lottie';
import loginAnimation from '../Animations/login-animation.json';
import './Form.css';
import HeaderNav from '../../components/HeaderNav';

const Login = () => {
    const [uid, setUid] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('student');
    const navigate = useNavigate();

    const handleLogin = async () => {
        // Add your login logic here
        console.log('Logging in user:', uid, password, userType);
       
        const data = {uid, password, userType};
        console.log(data);
        try{const response = await axios.post("http://localhost:3000/login",data);
        console.log("the response that I got is ", response);
        localStorage.setItem("data1", JSON.stringify(response.data.user));
        console.log("The data1 is ", JSON.parse(localStorage.getItem("data1")));
        if(response.data.user.userType == "student"){
            navigate('/hero_Student');
        } 
        else {
            navigate('/hero_Admin');
        }
    }catch(e){
        console.log("The error is ",e);
    }
        };

    const handleRegistrationRedirect = () => {
        navigate('/Registration'); // Navigate to the Registration page
    };

    // Lottie options for login animation
    const loginOptions = {
        loop: true,
        autoplay: true,
        animationData: loginAnimation,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice',
        },
    };

    return (
        <>
        <HeaderNav/>
        <div className="container">
            <div className="form-container">
                {/* Left side - Login form */}
                <div className="form-left">
                    <h1>Login</h1>
                    <div className="login-form">
                        <label>UID:</label>
                        <input
                            type="text"
                            value={uid}
                            onChange={(e) => setUid(e.target.value)}
                        />

                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                         <label>User Type:</label>
                        <select
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="admin">Admin</option>
                        </select>

                        <button onClick={handleLogin}>Login</button>
                        <span> If, You do not have an account? </span>
                        <button className="register-btn" onClick={handleRegistrationRedirect}>Register</button>
                    </div>
                </div>

                {/* Right side - Login animation */}
                <div className="form-right">
                    <Lottie options={loginOptions} height={400} width={400} />
                </div>
            </div>
        </div>
        </>
    );
};

export default Login;
