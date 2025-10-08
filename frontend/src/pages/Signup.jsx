import React,{ useState } from 'react';
import axios from 'axios';
import AuthWrapper from '../components/AuthWrapper';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [data, setData] = useState({
        
        firstname: '',
        lastname: '',
        email: '',
        password: '',
    });
    const navigate = useNavigate();
    
    const [ , setError] = useState(''); 

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data: res } = await axios.post('http://localhost:5000/api/auth/signup', data);
            alert("Signup Successful! Please Login.");
            navigate('/login');
            console.log(res.message);
        }
        catch (error) {
            if (error.response && error.response.status >= 400 && error.response.status <= 500) {
                
                setError(error.response.data.message); 
            }
        }
    }
    return (
        <AuthWrapper title="Sign Up">
            <form onSubmit={handleSubmit} className="space-y-6">
                
                <input
                    type="text"
                    placeholder="First Name"
                    name="firstname" 
                    value={data.firstname} 
                    className='w-full border border-gray-300 p-2 rounded'
                    onChange={handleChange}
                    required
                />
                
                
                <input
                    type="text"
                    placeholder="Last Name"
                    name="lastname" 
                    value={data.lastname}
                    className='w-full border border-gray-300 p-2 rounded'
                    onChange={handleChange}
                    required
                />
                
                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={data.email}
                    className='w-full border border-gray-300 p-2 rounded'
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    className='w-full border border-gray-300 p-2 rounded'
                    value={data.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit"
                className='w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300'>
                Sign Up
                </button>
                <p
                className='text-gray-500 ml-20 cursor-pointer'
                > 
                Already have an account? <span className='text-blue-500' onClick={() => navigate('/login')}>Login</span> 	
                </p>
            </form>
        </AuthWrapper>
    );
}

export default Signup;