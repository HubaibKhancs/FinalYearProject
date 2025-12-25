import React from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding } from 'react-icons/fa';
import StepIndicator from './StepIndicator';

const businessCategoryOptions = [
    'Medical',
    'Technology',
    'Automotive',
    'Agriculture',
    'Manufacturing',
    'Retail',
    'Services',
    'Other'
];

const countryDialCodes = [
    { code: 'PK', dialCode: '+92', label: 'Pakistan' },
    { code: 'AE', dialCode: '+971', label: 'United Arab Emirates' },
    { code: 'SA', dialCode: '+966', label: 'Saudi Arabia' },
    { code: 'US', dialCode: '+1', label: 'United States' },
    { code: 'GB', dialCode: '+44', label: 'United Kingdom' },
    { code: 'CA', dialCode: '+1', label: 'Canada' },
    { code: 'AU', dialCode: '+61', label: 'Australia' },
    { code: 'CN', dialCode: '+86', label: 'China' },
    { code: 'DE', dialCode: '+49', label: 'Germany' },
    { code: 'FR', dialCode: '+33', label: 'France' },
    { code: 'IN', dialCode: '+91', label: 'India' }
];

const KYB = ({
    currentStep,
    kybData,
    errors,
    locationStatus,
    locationLoading,
    locationError,
    companyProfilePreview,
    handleKybChange,
    handleFileUpload,
    requestRealtimeLocation,
    nextStep,
    prevStep,
    completeVerification,
    validateEmail,
    validatePhoneNumber,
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
            <h1 className="text-2xl font-semibold text-[#333333] mb-2 lg:mb-1.5 text-center">Complete Your KYB</h1>
            <p className="text-[#6B7280] text-sm mb-6 lg:mb-4 text-center">Verify your business to continue</p>

            <StepIndicator steps={[1, 2, 3]} currentStep={currentStep} />

            {/* Step 1: Business Information */}
            {currentStep === 1 && (
                <div className="space-y-4 lg:space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Name</label>
                        <input
                            type="text"
                            name="businessName"
                            value={kybData.businessName}
                            onChange={handleKybChange}
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessName ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        {errors.businessName && <p className="text-[#E63946] text-xs mt-1">{errors.businessName}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Type</label>
                        <select
                            name="businessType"
                            value={kybData.businessType}
                            onChange={handleKybChange}
                            className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessType ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            style={{ boxSizing: 'border-box' }}
                            required
                        >
                            <option value="">Select business type</option>
                            <option value="sole-proprietorship">Sole Proprietorship</option>
                            <option value="partnership">Partnership</option>
                            <option value="corporation">Corporation</option>
                            <option value="llc">Limited Liability Company (LLC)</option>
                        </select>
                        {errors.businessType && <p className="text-[#E63946] text-xs mt-1">{errors.businessType}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Category</label>
                        <select
                            name="businessCategory"
                            value={kybData.businessCategory}
                            onChange={handleKybChange}
                            className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessCategory ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            style={{ boxSizing: 'border-box' }}
                            required
                        >
                            <option value="">Select category</option>
                            {businessCategoryOptions.map((category) => (
                                <option key={category} value={category.toLowerCase()}>
                                    {category}
                                </option>
                            ))}
                        </select>
                        {errors.businessCategory && (
                            <p className="text-[#E63946] text-xs mt-1">{errors.businessCategory}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Registration Number</label>
                        <input
                            type="text"
                            name="registrationNumber"
                            value={kybData.registrationNumber}
                            onChange={handleKybChange}
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.registrationNumber ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        {errors.registrationNumber && <p className="text-[#E63946] text-xs mt-1">{errors.registrationNumber}</p>}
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

            {/* Step 2: Business Details */}
            {currentStep === 2 && (
                <div className="space-y-4 lg:space-y-3">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Address</label>
                        <input
                            type="text"
                            name="businessAddress"
                            value={kybData.businessAddress}
                            onChange={handleKybChange}
                            className={`w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessAddress ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            required
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                            <button
                                type="button"
                                onClick={() => requestRealtimeLocation('kyb')}
                                className="text-xs text-[#3FA9F5] hover:text-[#F39C12] font-medium"
                            >
                                {locationLoading.kyb ? 'Fetching location...' : 'Use current location'}
                            </button>
                            {locationStatus.kyb && (
                                <p className="text-[11px] text-[#6B7280]">{locationStatus.kyb}</p>
                            )}
                        </div>
                        {locationError.kyb && (
                            <p className="text-[#E63946] text-xs mt-1">{locationError.kyb}</p>
                        )}
                        {errors.businessAddress && <p className="text-[#E63946] text-xs mt-1">{errors.businessAddress}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">City</label>
                            <input
                                type="text"
                                name="businessCity"
                                value={kybData.businessCity}
                                onChange={handleKybChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="City"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">State / Province</label>
                            <input
                                type="text"
                                name="businessState"
                                value={kybData.businessState}
                                onChange={handleKybChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="State"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#333333] mb-1">Country</label>
                            <input
                                type="text"
                                name="businessCountry"
                                value={kybData.businessCountry}
                                onChange={handleKybChange}
                                className="w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                                placeholder="Country"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Email</label>
                        <input
                            type="email"
                            name="businessEmail"
                            value={kybData.businessEmail}
                            onChange={handleKybChange}
                            onBlur={() => setErrors(prev => ({ ...prev, businessEmail: validateEmail(kybData.businessEmail) }))}
                            className={`w-full max-w-full px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessEmail ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                }`}
                            style={{ boxSizing: 'border-box' }}
                            required
                        />
                        {errors.businessEmail && <p className="text-[#E63946] text-xs mt-1">{errors.businessEmail}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Business Contact Number</label>
                        <div className="flex flex-col gap-2 sm:flex-row">
                            <select
                                name="businessContactCountry"
                                value={kybData.businessContactCountry}
                                onChange={handleKybChange}
                                className="sm:w-40 px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                            >
                                {countryDialCodes.map((option) => (
                                    <option key={option.code} value={option.code}>
                                        {option.label} ({option.dialCode})
                                    </option>
                                ))}
                            </select>
                            <input
                                type="tel"
                                name="businessContactNumber"
                                value={kybData.businessContactNumber}
                                onChange={handleKybChange}
                                onBlur={() =>
                                    setErrors(prev => ({
                                        ...prev,
                                        businessContactNumber: validatePhoneNumber(kybData.businessContactNumber)
                                    }))
                                }
                                placeholder="Enter contact number"
                                className={`flex-1 px-3 py-2 lg:py-1.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12] ${errors.businessContactNumber ? 'border-[#E63946]' : 'border-[#E5E7EB]'
                                    }`}
                                required
                            />
                        </div>
                        {errors.businessContactNumber && (
                            <p className="text-[#E63946] text-xs mt-1">{errors.businessContactNumber}</p>
                        )}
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

            {/* Step 3: Document Upload */}
            {currentStep === 3 && (
                <div className="space-y-6 lg:space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-2">
                            Upload Company Profile Document
                        </label>
                        <div
                            className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center cursor-pointer hover:border-[#F39C12] hover:bg-[#F9FAFB] transition"
                            onClick={() => document.getElementById('company-profile-doc').click()}
                        >
                            <FaBuilding className="text-3xl text-[#3FA9F5] mx-auto mb-2" />
                            <p className="text-[#333333] text-sm">Click to upload company profile</p>
                            <p className="text-xs text-[#6B7280] mt-1">PDF, DOC, DOCX, JPG, or PNG (max 10MB)</p>
                            <input
                                type="file"
                                id="company-profile-doc"
                                accept=".pdf,.doc,.docx,image/*"
                                className="hidden"
                                onChange={(e) => handleFileUpload(e, 'companyProfileDoc', 'kyb')}
                            />
                        </div>
                        {kybData.companyProfileDoc && (
                            <div className="mt-3 space-y-2">
                                <p className="text-sm text-[#333333] break-words">{kybData.companyProfileDoc.name}</p>
                                {companyProfilePreview ? (
                                    <img
                                        src={companyProfilePreview}
                                        alt="Company profile preview"
                                        className="w-full rounded-md border border-[#E5E7EB] object-cover max-h-48"
                                    />
                                ) : (
                                    <p className="text-xs text-[#6B7280]">Preview available for images only.</p>
                                )}
                            </div>
                        )}
                        {errors.companyProfileDoc && (
                            <p className="text-[#E63946] text-xs mt-1">{errors.companyProfileDoc}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#333333] mb-1">Tax Identification Number (Optional)</label>
                        <input
                            type="text"
                            name="taxNumber"
                            value={kybData.taxNumber}
                            onChange={handleKybChange}
                            className="w-full px-3 py-2 lg:py-1.5 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F39C12] focus:border-[#F39C12]"
                        />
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
                            className="flex-1 py-2.5 lg:py-2 bg-[#F39C12] text-white rounded-md hover:bg-[#d68910] transition font-medium text-sm"
                        >
                            Complete Verification
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default KYB;
