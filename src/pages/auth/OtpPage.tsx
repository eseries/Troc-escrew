import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import { mockAuth } from '../../services/mockApi';
import { useAuthStore } from '../../store';

const OtpPage: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);
  
  const phone = location.state?.phone || 'your phone';

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) return;

    setIsLoading(true);
    try {
      const isValid = await mockAuth.verifyOtp(otp);
      if (isValid) {
        const { user, token } = await mockAuth.login(phone);
        setAuth(user, token);
        navigate('/dashboard');
      } else {
        alert('Invalid OTP. Use 1234');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 flex flex-col justify-center min-h-[90vh] bg-white">
      <div className="space-y-4 mb-10">
        <h1 className="text-2xl font-bold text-gray-900">Verify your phone</h1>
        <p className="text-gray-500 text-sm">We've sent a 4-digit code to <span className="text-gray-900 font-semibold">{phone}</span></p>
      </div>

      <form onSubmit={handleVerify} className="space-y-6">
        <Input 
          label="Verification Code" 
          placeholder="Enter 4-digit code" 
          type="number"
          maxLength={4}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Verify & Login
        </Button>
      </form>

      <div className="mt-8 text-center space-y-4">
        <p className="text-sm text-gray-500">Didn't receive the code?</p>
        <button className="text-primary font-semibold text-sm">Resend Code</button>
      </div>
    </div>
  );
};

export default OtpPage;
