import React from 'react';
import { Link } from 'react-router-dom';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterCredentials = ({
    formData,
    errors,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    handleChange,
    handleSubmit,
    handleGoogleRegister,
    validateEmail,
    validatePassword,
    setErrors
}) => {
    return (
        <div>
            <div className="flex justify-between items-start mb-4">
                <Link
                    to="/"
                    className="text-[#6B7280] hover:text-[#F39C12] text-sm font-medium transition"
                >
                    ← Home
                </Link>
            </div>
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Create Account</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Enter your email and choose your password</p>

            {/* Google Register Button */}
            <button
                onClick={handleGoogleRegister}
                className="w-full flex items-center justify-center gap-3 bg-white border border-[#E5E7EB] rounded-md py-2.5 lg:py-2 mb-6 lg:mb-4 hover:bg-[#F9FAFB] transition font-medium text-sm text-[#333333]"
            >
                <FaGoogle className="text-[#3FA9F5]" />
                Sign up with Google
            </button>

            <div className="relative my-6 lg:my-4">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#E5E7EB]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-[#6B7280]">Or</span>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="space-y-4 lg:space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => setErrors(prev => ({ ...prev, email: validateEmail(formData.email) }))}
                            className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.email ? 'border-[#E63946]' : 'border-[#E5E7EB]'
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
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onBlur={() => setErrors(prev => ({ ...prev, password: validatePassword(formData.password) }))}
                                className={`w-full px-3 py-2 lg:py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.password ? 'border-[#E63946]' : 'border-[#E5E7EB]'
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
                        <div className="flex items-start mt-1">
                            <span className="text-[#6B7280] text-xs">Passwords must be at least 6 characters.</span>
                        </div>
                        {errors.password && <p className="text-[#E63946] text-xs mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Re-enter password</label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onBlur={() => setErrors(prev => ({
                                    ...prev,
                                    confirmPassword: formData.confirmPassword === formData.password ? '' : 'Passwords do not match'
                                }))}
                                className={`w-full px-3 py-2 lg:py-1.5 pr-10 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.confirmPassword ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                    }`}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#333333]"
                            >
                                {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </div>
                        {errors.confirmPassword && <p className="text-[#E63946] text-xs mt-1">{errors.confirmPassword}</p>}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white bg-[#F39C12] hover:bg-[#d68910] mt-6 lg:mt-4"
                >
                    Next step
                </button>

                <div className="text-center mt-6 lg:mt-4">
                    <p className="text-[#6B7280] text-xs leading-relaxed">
                        By creating an account, you agree to GlobalBidChain's Terms and Conditions and Privacy Policy.
                    </p>
                </div>

                <div className="text-center mt-6 lg:mt-4">
                    <p className="text-[#6B7280] text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#3FA9F5] hover:text-[#F39C12] font-medium">
                            Sign in
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default RegisterCredentials;
