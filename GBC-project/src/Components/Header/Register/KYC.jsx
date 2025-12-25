import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaCamera } from 'react-icons/fa';
import StepIndicator from './StepIndicator';

const KYC = ({
    currentStep,
    kycData,
    errors,
    locationStatus,
    locationLoading,
    locationError,
    faceVerification,
    videoRef,
    handleKycChange,
    handleFileUpload,
    requestRealtimeLocation,
    nextStep,
    prevStep,
    startCamera,
    captureFace,
    completeVerification,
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
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Complete Your KYC</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Verify your identity to continue</p>

            <StepIndicator steps={[1, 2, 3]} currentStep={currentStep} />

            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
                <div className="space-y-4 lg:space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={kycData.fullName}
                            onChange={handleKycChange}
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.fullName ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        {errors.fullName && <p className="text-[#E63946] text-xs mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">CNIC Number</label>
                        <input
                            type="text"
                            name="cnicNumber"
                            value={kycData.cnicNumber}
                            onChange={handleKycChange}
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.cnicNumber ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        {errors.cnicNumber && <p className="text-[#E63946] text-xs mt-1">{errors.cnicNumber}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Location</label>
                        <input
                            type="text"
                            name="location"
                            value={kycData.location}
                            onChange={handleKycChange}
                            placeholder="Enter your city or location"
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.location ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                            <button
                                type="button"
                                onClick={() => requestRealtimeLocation('kyc')}
                                className="text-xs text-[#3FA9F5] hover:text-[#F39C12] font-medium"
                            >
                                {locationLoading.kyc ? 'Fetching location...' : 'Use current location'}
                            </button>
                            {locationStatus.kyc && (
                                <p className="text-[11px] text-[#6B7280]">{locationStatus.kyc}</p>
                            )}
                        </div>
                        {locationError.kyc && (
                            <p className="text-[#E63946] text-xs mt-1">{locationError.kyc}</p>
                        )}
                        {errors.location && <p className="text-[#E63946] text-xs mt-1">{errors.location}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">City</label>
                            <input
                                type="text"
                                name="city"
                                value={kycData.city}
                                onChange={handleKycChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="City"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">State / Province</label>
                            <input
                                type="text"
                                name="state"
                                value={kycData.state}
                                onChange={handleKycChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="State"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">Country</label>
                            <input
                                type="text"
                                name="country"
                                value={kycData.country}
                                onChange={handleKycChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="Country"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={nextStep}
                        className="w-full py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white bg-[#F39C12] hover:bg-[#d68910] mt-6 lg:mt-4"
                    >
                        Next
                    </button>
                </div>
            )}

            {/* Step 2: Document Upload */}
            {currentStep === 2 && (
                <div className="space-y-6 lg:space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-2">Upload CNIC Front Side</label>
                        <div
                            className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center cursor-pointer hover:border-[#F39C12] hover:bg-[#F9FAFB] transition"
                            onClick={() => document.getElementById('cnic-front').click()}
                        >
                            <FaUser className="text-3xl text-[#3FA9F5] mx-auto mb-2" />
                            <p className="text-[#333333] text-sm">Click to upload CNIC front side</p>
                            <p className="text-xs text-[#6B7280] mt-1">JPG, PNG or PDF, max 5MB</p>
                            <input
                                type="file"
                                id="cnic-front"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileUpload(e, 'cnicFront', 'kyc')}
                            />
                        </div>
                        {kycData.cnicFront && (
                            <p className="text-xs text-[#6B7280] mt-1 break-words">{kycData.cnicFront.name}</p>
                        )}
                        {errors.cnicFront && <p className="text-[#E63946] text-xs mt-1">{errors.cnicFront}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-2">Upload CNIC Back Side</label>
                        <div
                            className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center cursor-pointer hover:border-[#F39C12] hover:bg-[#F9FAFB] transition"
                            onClick={() => document.getElementById('cnic-back').click()}
                        >
                            <FaUser className="text-3xl text-[#3FA9F5] mx-auto mb-2" />
                            <p className="text-[#333333] text-sm">Click to upload CNIC back side</p>
                            <p className="text-xs text-[#6B7280] mt-1">JPG, PNG or PDF, max 5MB</p>
                            <input
                                type="file"
                                id="cnic-back"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileUpload(e, 'cnicBack', 'kyc')}
                            />
                        </div>
                        {kycData.cnicBack && (
                            <p className="text-xs text-[#6B7280] mt-1 break-words">{kycData.cnicBack.name}</p>
                        )}
                        {errors.cnicBack && <p className="text-[#E63946] text-xs mt-1">{errors.cnicBack}</p>}
                    </div>

                    <div className="flex gap-4 mt-6 lg:mt-4">
                        <button
                            type="button"
                            onClick={prevStep}
                            className="flex-1 py-2.5 lg:py-2 border border-[#E5E7EB] text-[#333333] rounded-md hover:bg-[#F9FAFB] transition font-medium text-sm"
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={nextStep}
                            className="flex-1 py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white bg-[#F39C12] hover:bg-[#d68910]"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}

            {/* Step 3: Face Verification */}
            {currentStep === 3 && (
                <div className="space-y-6 lg:space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-2">Face Verification</label>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="bg-[#F9FAFB] rounded-lg h-64 flex items-center justify-center border border-[#E5E7EB] overflow-hidden">
                                {faceVerification.stream ? (
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        muted
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center text-[#6B7280] px-4">
                                        <FaCamera className="text-4xl mx-auto mb-2" />
                                        <p className="text-sm">Allow camera access to start face verification</p>
                                    </div>
                                )}
                            </div>
                            <div className="bg-[#F9FAFB] rounded-lg h-64 flex items-center justify-center border border-[#E5E7EB] overflow-hidden">
                                {faceVerification.snapshot ? (
                                    <img
                                        src={faceVerification.snapshot}
                                        alt="Captured face"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <p className="text-sm text-[#6B7280] px-4 text-center">No capture yet</p>
                                )}
                            </div>
                        </div>
                        {faceVerification.error && (
                            <p className="text-[#E63946] text-xs mt-2">{faceVerification.error}</p>
                        )}
                        <div className="flex flex-col gap-3 mt-4 sm:flex-row">
                            <button
                                type="button"
                                className="flex-1 py-2.5 lg:py-2 border border-[#E5E7EB] text-[#333333] rounded-md hover:bg-[#F9FAFB] transition font-medium text-sm"
                                onClick={startCamera}
                            >
                                Start Camera
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white ${faceVerification.stream ? 'bg-[#3FA9F5] hover:bg-[#3498db]' : 'bg-[#9CA3AF] cursor-not-allowed'
                                    }`}
                                onClick={captureFace}
                                disabled={!faceVerification.stream}
                            >
                                Capture
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6 lg:mt-4">
                        <button
                            type="button"
                            onClick={prevStep}
                            className="flex-1 py-2.5 lg:py-2 border border-[#E5E7EB] text-[#333333] rounded-md hover:bg-[#F9FAFB] transition font-medium text-sm"
                        >
                            Back
                        </button>
                        <button
                            type="button"
                            onClick={completeVerification}
                            className={`flex-1 py-2.5 lg:py-2 rounded-md transition font-medium text-sm text-white ${faceVerification.hasCaptured ? 'bg-[#F39C12] hover:bg-[#d68910]' : 'bg-[#F3C77E] cursor-not-allowed'
                                }`}
                            disabled={!faceVerification.hasCaptured}
                        >
                            Complete Verification
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KYC;
