import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {

    const[name,setName] = useState('');
    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');


    
const handleRegister = async (e) => {
    e.preventDefault();

    try {

        const response = await fetch(
            'http://localhost:3000/users',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || 'Registration failed');
            return;
        }

        alert('Customer Registered Successfully!');

        console.log('Registered Customer:', data);

        // Clear input fields
        setName('');
        setEmail('');
        setPassword('');

    } catch (error) {

        console.error('Register Error:', error);
        alert('Cannot connect to backend');

    }
};

  return (
    <div>
        <div>
            <h1>Registeration Form</h1>
            <form onSubmit={handleRegister}>
                <div>
                    <label>Name</label>
                    <input type='text' placeholder='Enter Name' value={name} 
                    onChange={(e)=>setName(e.target.value)}/>
                </div>
                <div>
                    <label>Email</label>
                    <input type='email' placeholder='Enter Email' value={email}
                    onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div>
                    <label>Password</label>
                    <input type='password' placeholder='Enter Password' value={password}
                    onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <button>Sign Up</button>
                <p>
                    Already have an account?
                    <Link to="/login"> Login Here</Link>
                </p>
            </form>
        </div>
    </div>
  )
}


export default Register