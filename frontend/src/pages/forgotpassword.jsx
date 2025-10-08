import React,{ useState }  from 'react';
import axios from 'axios';
import AuthWrapper from '../components/AuthWrapper';


const ForgotPassword = () => {
    const [email,setEmail]=useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/forgotpassword', { email });
            alert('Password reset link sent to your email');
        }
        catch (error) {
            console.error("Error sending reset link:", error);
            alert('Failed to send reset link. Please try again.');
        }
    }
    return (
        <AuthWrapper title="Forgot Password">
            <form onSubmit={handleSubmit} className="space-y-6">
                
                <input  
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={email}
                    className='w-full border border-gray-300 p-2 rounded'
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
                    Send Reset Link
                </button>
            </form>
        </AuthWrapper>
    );
}

export default ForgotPassword;