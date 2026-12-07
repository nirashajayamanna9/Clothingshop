
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch(
                'http://localhost:3000/users/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || 'Login failed');
                return;
            }

            alert('Login successful!');

            console.log('Customer Details:', data.customer);

            
            localStorage.setItem(
                'customer',
                JSON.stringify(data.customer)
            );

        } catch (error) {

            console.error('Login Error:', error);
            alert('Cannot connect to backend');

        }
    };

    return (
        <div>
            <div>
                <h1>Login</h1>

                <form onSubmit={handleLogin}>

                    <input
                        type='email'
                        placeholder='Enter Email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type='password'
                        placeholder='Enter Password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type='submit'>Login</button>
                    <p>
                        Don't have an account?
                        <Link to="/register"> Register Here</Link>
                    </p>

                </form>
            </div>
        </div>
    )
}

export default Login
