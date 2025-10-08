import React, { useState } from 'react';
import axios from 'axios';
import AuthWrapper from '../components/AuthWrapper';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [data, setData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', data);
            console.log(res.data);
            alert("Login Successful! Welcome back.");
            
            navigate('/dashboard'); // Redirect to dashboard after login
        } catch (err) {
            console.error("Login failed:", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Login failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthWrapper title="Login">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && <p className="text-red-500">{error}</p>}
                <input
                    type="email"
                    placeholder="Enter your Email"
                    name="email"
                    value={data.email}
                    className="w-full border border-gray-300 p-2 rounded"
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    placeholder="Enter your Password"
                    name="password"
                    value={data.password}
                    className="w-full border border-gray-300 p-2 rounded"
                    onChange={handleChange}
                    required
                />
                <div className="flex justify-between items-center text-sm">
                    <Link to="/forgotpassword" className="text-blue-500 hover:underline">
                        Forgot Password?
                    </Link>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2 px-4 rounded text-white ${loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'} transition duration-300`}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </AuthWrapper>
    );
};

export default Login;
