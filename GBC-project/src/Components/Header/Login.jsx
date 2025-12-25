import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (value) => {
    if (!value) return 'Email is required';
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) ? '' : 'Invalid email address';
  };

  const validatePassword = (value) => {
    if (!value) return 'Password is required';
    return '';
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError, password: '' });
      return;
    }
    alert(`Password reset link sent to ${email}`);
    setShowForgotPassword(false);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    setErrors({ email: emailError, password: passwordError });
    if (emailError || passwordError) return;
    console.log('Logging in with:', { email, password });
  };

  const handleGoogleLogin = () => {
    alert('Google login would be implemented here.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      {/* Centered Form Container */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6 lg:p-6">
        {showForgotPassword ? (
          // Forgot Password Form
          <div>
            <div className="flex justify-between items-start mb-4">
              <Link 
                to="/" 
                className="text-[#6B7280] hover:text-[#F39C12] text-sm font-medium transition"
              >
                ← Home
              </Link>
            </div>
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Reset Your Password</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Enter your email to receive a password reset link</p>
            
            <form onSubmit={handleForgotPassword}>
              <div className="space-y-4 lg:space-y-3">
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
                    }}
                    onBlur={() => setErrors(prev => ({ ...prev, email: validateEmail(email) }))}
                    className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${
                      errors.email ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                    }`}
                    style={{ boxSizing: 'border-box' }}
                    required
                  />
                  {errors.email && <p className="text-[#E63946] text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="flex justify-between items-center mt-6 lg:mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setErrors({ email: '', password: '' });
                  }}
                  className="text-[#3FA9F5] hover:text-[#F39C12] text-sm font-medium"
                >
                  Back to Login
                </button>
                
                <button
                  type="submit"
                  className="px-6 py-2 lg:py-1.5 bg-[#F39C12] text-white rounded-md hover:bg-[#d68910] transition font-medium text-sm"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        ) : (
          // Login Form
          <div>
            <div className="flex justify-between items-start mb-4">
              <Link 
                to="/" 
                className="text-[#6B7280] hover:text-[#F39C12] text-sm font-medium transition"
              >
                ← Home
              </Link>
            </div>
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Sign In</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Welcome back to GlobalBidChain</p>

            {/* Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 bg-white border border-[#E5E7EB] rounded-md py-2.5 lg:py-2 mb-6 lg:mb-4 hover:bg-[#F9FAFB] transition font-medium text-sm text-[#333333]"
            >
              <FaGoogle className="text-[#3FA9F5]" />
              Continue with Google
            </button>

            <div className="relative my-6 lg:my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E5E7EB]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-[#6B7280]">Or</span>
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="space-y-4 lg:space-y-3">
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => ({ ...prev, email: validateEmail(e.target.value) }));
                    }}
                    onBlur={() => setErrors(prev => ({ ...prev, email: validateEmail(email) }))}
                    className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${
                      errors.email ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                    }`}
                    style={{ boxSizing: 'border-box' }}
                    required
                  />
                  {errors.email && <p className="text-[#E63946] text-xs mt-1">{errors.email}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors(prev => ({ ...prev, password: validatePassword(e.target.value) }));
                      }}
                      onBlur={() => setErrors(prev => ({ ...prev, password: validatePassword(password) }))}
                      className={`w-full px-3 py-2 lg:py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${
                        errors.password ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                      }`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#333333]"
                    >
                      {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-[#E63946] text-xs mt-1">{errors.password}</p>}
                </div>
              </div>

              <div className="text-right my-4 lg:my-3">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-[#3FA9F5] hover:text-[#F39C12] text-sm font-medium"
                >
                  Forgot password?
                </button>
              </div>
              
              <button
                type="submit"
                className="w-full py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white bg-[#F39C12] hover:bg-[#d68910]"
              >
                Sign In
              </button>
              
              <div className="text-center mt-6 lg:mt-4">
                <p className="text-[#6B7280] text-sm">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-[#3FA9F5] hover:text-[#F39C12] font-medium">
                    Register
                  </Link>
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;