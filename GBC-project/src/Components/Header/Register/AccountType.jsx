import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaBuilding } from 'react-icons/fa';

const AccountType = ({ setCurrentSection, setCurrentStep, setErrors }) => {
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
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Select Account Type</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Choose the type of account you want to create</p>

            <div className="space-y-4 lg:space-y-3 mb-6 lg:mb-4">
                <div
                    className="border-2 border-[#E5E7EB] rounded-lg p-6 text-center cursor-pointer transition-all hover:border-[#F39C12] hover:shadow-md"
                    onClick={() => {
                        setCurrentSection('kyc');
                        setCurrentStep(1);
                        setErrors({});
                    }}
                >
                    <FaUser className="text-4xl text-[#3FA9F5] mx-auto mb-3" />
                    <p className="text-[#333333] font-medium mb-1">Individual Account</p>
                    <p className="text-sm text-[#6B7280]">For customers and individual users</p>
                </div>

                <div
                    className="border-2 border-[#E5E7EB] rounded-lg p-6 text-center cursor-pointer transition-all hover:border-[#F39C12] hover:shadow-md"
                    onClick={() => {
                        setCurrentSection('kyb');
                        setCurrentStep(1);
                        setErrors({});
                    }}
                >
                    <FaBuilding className="text-4xl text-[#3FA9F5] mx-auto mb-3" />
                    <p className="text-[#333333] font-medium mb-1">Business Account</p>
                    <p className="text-sm text-[#6B7280]">For companies and organizations</p>
                </div>
            </div>

            <button
                onClick={() => {
                    setCurrentSection('register');
                    setErrors({});
                }}
                className="w-full py-2.5 lg:py-2 border border-[#E5E7EB] text-[#333333] rounded-md hover:bg-[#F9FAFB] transition font-medium text-sm"
            >
                Back
            </button>
        </div>
    );
};

export default AccountType;
