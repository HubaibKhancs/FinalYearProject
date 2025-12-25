import React from 'react';
import { Link } from 'react-router-dom';

const SuccessMessage = () => {
    return (
        <div className="text-center">
            <div className="flex justify-between items-start mb-4">
                <Link
                    to="/"
                    className="text-[#6B7280] hover:text-[#F39C12] text-sm font-medium transition"
                >
                    ← Home
                </Link>
            </div>
            <div className="w-20 h-20 bg-[#F39C12] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl text-[#F39C12]">✓</span>
            </div>
            <h1 className="text-2xl font-semibold text-[#333333] mb-2">Verification Successful!</h1>
            <p className="text-[#6B7280] text-sm mb-8">
                Your account has been successfully verified. You can now access all features of GlobalBidChain.
            </p>
            <button
                onClick={() => alert('Redirecting to dashboard...')}
                className="w-full py-2.5 rounded-md transition font-medium text-sm text-white bg-[#F39C12] hover:bg-[#d68910]"
            >
                Go to Dashboard
            </button>
        </div>
    );
};

export default SuccessMessage;
