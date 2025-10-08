import React,{ useState } from "react";
import axios from "axios";
import AuthWrapper from "../components/AuthWrapper";
import { useParams,useNavigate } from "react-router-dom";



const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const { token } = useParams();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:5000/api/users/resetpassword/${token}`, { password });
            alert('Password has been reset successfully');
            navigate('/login');
        }
        catch (error) {
            console.error("Error resetting password:", error);
            alert('Failed to reset password. Please try again.');
        }
    }
    return (
        <AuthWrapper title="Reset Password">
            <form onSubmit={handleSubmit} className="space-y-6">
                <input
                    type="password"
                    placeholder="Enter new password"
                    name="password"
                    value={password}
                    className='w-full border border-gray-300 p-2 rounded'
                    onChange={(e) => setPassword(e.target.value)}
                    required

                />
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
                    Reset Password
                </button>
            </form>
        </AuthWrapper>
    );
}   
export default ResetPassword;